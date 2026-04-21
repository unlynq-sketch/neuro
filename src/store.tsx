import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { NeuroNode, NeuroLink, Message, NodeType, Settings } from './types';

interface AppContextType {
  nodes: NeuroNode[];
  links: NeuroLink[];
  messages: Message[];
  settings: Settings;
  addMessage: (msg: Message) => void;
  addNode: (type: NodeType, content: string) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  removeNode: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [nodes, setNodes] = useState<NeuroNode[]>(() => {
    const saved = localStorage.getItem('neuro_nodes');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [links, setLinks] = useState<NeuroLink[]>(() => {
    const saved = localStorage.getItem('neuro_links');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('neuro_messages');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'greeting',
        role: 'assistant',
        content: 'I am Neuro. What is on your mind?'
      }
    ];
  });
  
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('neuro_settings');
    if (saved) return JSON.parse(saved);
    return {
      subscription: 'free',
      privacyMode: 'strict',
    };
  });

  // Persist state changes to localStorage
  useEffect(() => {
    localStorage.setItem('neuro_nodes', JSON.stringify(nodes));
  }, [nodes]);

  useEffect(() => {
    localStorage.setItem('neuro_links', JSON.stringify(links));
  }, [links]);

  useEffect(() => {
    localStorage.setItem('neuro_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('neuro_settings', JSON.stringify(settings));
  }, [settings]);

  const addMessage = (msg: Message) => {
    setMessages((prev) => [...prev, msg]);
  };

  const addNode = (type: NodeType, content: string) => {
    const id = Date.now().toString();
    
    // Generate a position 
    // We want the network to grow outward from the center
    const radius = 2 + (nodes.length * 0.1); // Slowly expands
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos(2 * Math.random() - 1);
    
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    const newNode: NeuroNode = {
      id,
      type,
      content,
      x,
      y,
      z,
      timestamp: new Date().toISOString()
    };

    setNodes((prev) => {
      const newNodes = [...prev, newNode];
      // Create links to some recently added nodes to form a network
      if (prev.length > 0) {
        setLinks((prevLinks) => {
          const newLinks = [...prevLinks];
          // Connect to the previous node always
          newLinks.push({ source: prev[prev.length - 1].id, target: newNode.id });
          
          // Randomly connect to 1 or 2 other older nodes
          const numConnections = Math.floor(Math.random() * 2);
          for(let i = 0; i < numConnections; i++) {
             const randomIdx = Math.floor(Math.random() * prev.length);
             if (randomIdx !== prev.length - 1) { // avoid duplicate
                newLinks.push({ source: prev[randomIdx].id, target: newNode.id });
             }
          }
          return newLinks;
        });
      }
      return newNodes;
    });
  };

  const removeNode = (id: string) => {
     setNodes((prev) => prev.filter(n => n.id !== id));
     setLinks((prev) => prev.filter(l => l.source !== id && l.target !== id));
  };

  const updateSettings = (updates: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider value={{ nodes, links, messages, settings, addMessage, addNode, updateSettings, removeNode }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
