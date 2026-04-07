
export interface GeminiApp {
  id: string;
  name: string;
  description: string;
  category: 'productivity' | 'creative' | 'technical' | 'utility';
  icon: string;
  launchUrl?: string;
  createdAt: string;
}

export enum AppCategory {
  PRODUCTIVITY = 'productivity',
  CREATIVE = 'creative',
  TECHNICAL = 'technical',
  UTILITY = 'utility'
}
