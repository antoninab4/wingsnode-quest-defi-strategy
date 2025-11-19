export interface QuestStep {
  id: number;
  title: string;
  content: string;
  type: 'intro' | 'concept' | 'action' | 'math' | 'risk' | 'simulator' | 'outro';
}

export interface SimulationData {
  initialCapital: number;
  borrowAmountMNT: number;
  mntPrice: number;
  ccPrice: number;
  weeklyProfit: number;
  apy: number;
}

export enum ChatRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: ChatRole;
  text: string;
  timestamp: number;
}