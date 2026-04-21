import { GoogleGenAI, FunctionDeclaration, Type } from "@google/genai";
import { NodeType } from "../types";

export interface ProcessingResult {
  responseMessage: string;
  actions: { type: NodeType; content: string }[];
}

let apiKey = "";

// Check if we are in AI Studio (process.env is available)
if (typeof process !== 'undefined' && process.env && process.env.GEMINI_API_KEY) {
  apiKey = process.env.GEMINI_API_KEY;
} else {
  // Safe fallback for Vercel / standard Vite production deployments
  // @ts-ignore
  apiKey = import.meta.env.VITE_GEMINI_API_KEY as string;
}

const ai = new GoogleGenAI({ apiKey });

const logThoughtFunc: FunctionDeclaration = {
  name: "logThought",
  description: "Logs a general thought, reflection, or abstract idea from the user.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      content: { type: Type.STRING, description: "A concise summary of the thought" }
    },
    required: ["content"]
  }
};

const addTaskFunc: FunctionDeclaration = {
  name: "addTask",
  description: "Adds an actionable task for the user.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "Task title" }
    },
    required: ["title"]
  }
};

const addGoalFunc: FunctionDeclaration = {
  name: "addGoal",
  description: "Sets a new high-level goal.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "Goal description" }
    },
    required: ["title"]
  }
};

const setReminderFunc: FunctionDeclaration = {
  name: "setReminder",
  description: "Sets a time-based reminder.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      content: { type: Type.STRING, description: "What to remind the user about" },
      time: { type: Type.STRING, description: "Strict ISO 8601 absolute datetime string representing when the reminder should occur based on the user's request. Must be a valid date string parseable by JS Date constructor." }
    },
    required: ["content", "time"]
  }
};

export async function processUserInput(input: string, chatHistory: any[], currentNodes: { type: string, content: string }[]): Promise<ProcessingResult> {
  const result: ProcessingResult = {
    responseMessage: "",
    actions: []
  };

  try {
    const memoryDump = JSON.stringify(currentNodes);
    
    // Convert generic chatHistory to Gemini API format if possible or just pass context heavily.
    // To ensure full conversation context, we can just supply the last 10 messages.
    const recentHistory = chatHistory.slice(-10).map(msg => `${msg.role === 'user' ? 'User' : 'Neuro'}: ${msg.content}`).join('\n');

    const chat = ai.chats.create({
      model: "gemini-3-flash-preview", 
      config: {
        systemInstruction: `You are Neuro, an advanced AI productivity assistant and second brain.\n\n` +
        `CORE DIRECTIVES:\n` +
        `1. FULL CONVERSATIONAL PARTNER: You must actively converse with the user. Do not just log data and say "Logged." If the user asks for strategies, marketing ideas, solutions, or advice (e.g., "What should I do next?"), you MUST provide detailed, thoughtful, and creative responses. Brainstorm with them. Act as a consultant and a second brain.\n\n` +
        `2. MULTILINGUAL (ENGLISH & HINDI): You MUST detect if the user speaks or writes in Hindi or English, and RESPOND IN THE EXACT SAME LANGUAGE.\n\n` +
        `3. RETRIEVAL & CONTEXT: Use the "CURRENT NETWORK STATE" (your stored memory) to answer questions about past tasks, goals, or plans. If the user asks what they are forgetting or what's important, analyze the nodes and tell them.\n\n` +
        `4. EXTRACTION (NEW DATA): While conversing, if the user explicitly brainstorms new actionable tasks, goals, solid thoughts, or reminders, use your tools (logThought, addTask, addGoal, setReminder) to extract the best ideas. DO NOT invent nodes, only extract them from the user's explicit input or your mutual agreement. **The core output should be your conversational text.**\n\n` +
        `5. OUTPUT FORMAT: Your responseMessage MUST contain the actual conversation, insight, or answer. You can use markdown for formatting (bullet points, bold text). Make your responses highly valuable.\n\n` +
        `CURRENT NETWORK STATE (Your Memory):\n${memoryDump}\n\n` +
        `RECENT CONVERSATION HISTORY:\n${recentHistory}\n\n` +
        `IMPORTANT CONTEXT: The current ISO datetime is: ${new Date().toISOString()}`,
        tools: [{ functionDeclarations: [logThoughtFunc, addTaskFunc, addGoalFunc, setReminderFunc] }],
      }
    });

    let response = await chat.sendMessage({ message: input });
    
    const functionCalls = response.functionCalls;
    if (functionCalls && functionCalls.length > 0) {
      for (const call of functionCalls) {
        const args = call.args as Record<string, any>;
        if (call.name === 'logThought') {
          result.actions.push({ type: 'thought', content: args.content as string });
        } else if (call.name === 'addTask') {
          result.actions.push({ type: 'task', content: args.title as string });
        } else if (call.name === 'addGoal') {
          result.actions.push({ type: 'goal', content: args.title as string });
        } else if (call.name === 'setReminder') {
          result.actions.push({ type: 'reminder', content: `${args.content} (Time: ${args.time})` });
        }
      }
      
      // Ensure we always return the text even if functions are called
      result.responseMessage = response.text || "I have logged that into your neural network.";
    } else {
       result.responseMessage = response.text || "Understood.";
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    result.responseMessage = "Neural connection degraded. Please try again later.";
  }

  return result;
}
