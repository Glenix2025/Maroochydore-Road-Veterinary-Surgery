import { FaqItem } from '../data/faqData';

export interface ActionButton {
  label: string;
  url: string;
  type: 'booking' | 'portal' | 'phone' | 'emergency' | 'email' | 'map' | 'custom';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  matchedFaq?: FaqItem;
  actions?: ActionButton[];
  suggestedFollowUps?: string[];
  isEmergencyAlert?: boolean;
  isFallback?: boolean;
}

export interface QuickPrompt {
  id: string;
  icon: string;
  label: string;
  query: string;
  category: string;
}
