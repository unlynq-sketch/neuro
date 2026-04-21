import ReactMarkdown from 'react-markdown';
import { useState, useRef, useEffect } from 'react';
import { useApp } from '../store';
import { processUserInput } from '../services/geminiService';
import { Mic, Send, Settings as SettingsIcon } from 'lucide-react';
import { SettingsModal } from './SettingsModal';

export function ChatInterface() {
  const { messages, addMessage, addNode, nodes } = useApp();
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize speech recognition if available
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      // Do not explicitly set the language, allow the browser to auto-detect/use default native multilingual OS behaviors or hinglish.
      
      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setInput(currentTranscript);
      };
      
      recognition.onend = () => {
        setIsRecording(false);
      };
      
      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };
      
      recognitionRef.current = recognition;
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      if (recognitionRef.current) {
        setInput(''); // Clear input for fresh thoughts
        try {
          recognitionRef.current.start();
          setIsRecording(true);
        } catch(e) {
          console.error("Failed to start recording:", e);
        }
      } else {
        alert("Speech recognition is not supported in this browser.");
      }
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSend = async (textToProcess: string = input) => {
    if (!textToProcess.trim()) return;
    
    const userMessageId = Date.now().toString();
    addMessage({ id: userMessageId, role: 'user', content: textToProcess });
    setInput('');
    setIsProcessing(true);

    try {
      const result = await processUserInput(textToProcess, messages, nodes);
      
      const assistantMessageId = (Date.now() + 1).toString();
      addMessage({ id: assistantMessageId, role: 'assistant', content: result.responseMessage });

      result.actions.forEach(action => {
        addNode(action.type, action.content);

        // Standardize the way we check for reminders
        if (action.type === 'reminder') {
           const timeMatch = action.content.match(/\(Time:\s([^\)]+)\)/);
           if (timeMatch && timeMatch[1]) {
             const timeString = timeMatch[1];
             const targetTime = new Date(timeString).getTime();
             const now = Date.now();
             const delay = targetTime - now;
             
             // If the reminder is in the future and less than the max setTimeout delay
             if (delay > 0 && delay < 2147483647) {
                setTimeout(() => {
                  if ("Notification" in window && Notification.permission === "granted") {
                    new Notification("Neuro Reminder", { body: action.content });
                  } else {
                    alert(`Neuro Reminder:\n${action.content}`);
                  }
                }, delay);
             }
           }
        }
      });
    } catch (e) {
      addMessage({ id: (Date.now() + 1).toString(), role: 'assistant', content: 'Neural link interrupted.' });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full p-[40px] box-border relative bg-transparent">
      
      <div className="flex justify-end items-center mb-0 shrink-0 absolute top-[40px] right-[40px] z-20">
        <button 
          onClick={() => setShowSettings(true)}
          className="text-white/40 hover:text-white transition-colors flex items-center gap-2"
          title="Settings"
        >
          <SettingsIcon size={16} />
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-[32px] overflow-y-auto scrollbar-hide pb-6 pt-6">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex flex-col w-full`}
          >
            <div className={`
              ${msg.role === 'user' 
                ? 'text-[18px] leading-[1.5] text-[#FFF] max-w-[320px] font-[300]' 
                : 'text-[15px] leading-[1.6] text-white/80 max-w-[320px] pl-[16px] border-l border-white/10 prose prose-invert prose-p:leading-relaxed prose-pre:bg-white/5 prose-pre:text-white/80 prose-a:text-blue-400'
              }
            `}>
              {msg.role === 'user' ? `"${msg.content}"` : (
                 <div className="markdown-body">
                   <ReactMarkdown>{msg.content}</ReactMarkdown>
                 </div>
              )}
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex items-start">
            <div className="text-[15px] leading-[1.6] text-white/60 max-w-[320px] pl-[16px] border-l border-white/10 animate-pulse">...</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-auto relative pt-4 shrink-0">
        
        {isRecording && (
          <div className="absolute -top-6 left-0 flex items-center gap-2 bg-[#ff3333]/10 text-[#ff4444] px-3 py-1.5 rounded-full border border-[#ff4444]/30 animate-pulse z-10">
             <div className="w-2 h-2 rounded-full bg-[#ff4444] animate-ping" />
             <span className="text-xs uppercase tracking-widest font-semibold">Recording Active</span>
          </div>
        )}

        <div className="flex items-center gap-[4px] mb-[16px]">
          <div className={`w-[3px] rounded-[2px] transition-all duration-300 ${isRecording ? 'bg-[#ff4444] h-[10px] animate-pulse duration-75' : 'bg-[#505050] h-[10px]'}`} />
          <div className={`w-[3px] rounded-[2px] transition-all duration-300 ${isRecording ? 'bg-[#ff4444] h-[24px] animate-pulse duration-100' : 'bg-[#505050] h-[12px]'}`} />
          <div className={`w-[3px] rounded-[2px] transition-all duration-300 ${isRecording ? 'bg-[#ff4444] h-[18px] animate-pulse duration-150' : 'bg-[#505050] h-[18px]'}`} />
          <div className={`w-[3px] rounded-[2px] transition-all duration-300 ${isRecording ? 'bg-[#ff4444] h-[14px] animate-pulse duration-200' : 'bg-[#505050] h-[14px]'}`} />
          <div className={`w-[3px] rounded-[2px] transition-all duration-300 ${isRecording ? 'bg-[#ff4444] h-[8px] animate-pulse duration-[250ms]' : 'bg-[#505050] h-[8px]'}`} />
          <span className="ml-[10px] text-[12px] text-white/50">{isRecording ? "Listening... (Click Mic or hit Enter to send)" : "Ready."}</span>
        </div>

        <div className={`relative flex items-center bg-white/[0.03] border rounded-[12px] transition-all duration-300 ${isRecording ? 'border-[#ff4444]/50 shadow-[0_0_15px_rgba(255,68,68,0.2)]' : 'border-white/10 focus-within:border-white/30'}`}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                if (isRecording) {
                  recognitionRef.current?.stop();
                  setIsRecording(false);
                }
                handleSend();
              }
            }}
            placeholder="Speak or type a thought..."
            className="flex-1 bg-transparent border-none outline-none px-[20px] py-[16px] text-[14px] text-white placeholder-white/30"
          />
          
          <div className="flex items-center gap-2 pr-3">
            <button 
              onClick={toggleRecording}
              className={`p-2 rounded-full transition-all duration-300 ${
                isRecording 
                  ? 'text-[#ff4444] bg-[#ff4444]/20 drop-shadow-[0_0_10px_rgba(255,68,68,0.8)]' 
                  : 'text-white/40 hover:text-white'
              }`}
            >
              <Mic size={18} />
            </button>
            <button 
              onClick={() => {
                if (isRecording) {
                  recognitionRef.current?.stop();
                  setIsRecording(false);
                }
                handleSend();
              }}
              className={`p-2 transition-colors ${input.length > 0 && !isRecording ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]' : 'text-white/40 hover:text-white'}`}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
}
