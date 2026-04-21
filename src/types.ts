export type NodeType = 'thought' | 'task' | 'goal' | 'reminder';

export interface NeuroNode {
  id: string;
  type: NodeType;
  content: string;
  x: number;
  y: number;
  z: number;
  timestamp: string;
}

export interface NeuroLink {
  source: string; // id
  target: string; // id
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface Settings {
  subscription: 'free' | 'pro';
  privacyMode: 'standard' | 'strict'; // strict = don't store audio, anonymize data
}
