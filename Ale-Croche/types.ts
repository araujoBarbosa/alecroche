export interface Product {
  id: string;
  title: string;
  category: string;
  price?: string; // Optional if price is on request
  image: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
}

export enum SectionId {
  HOME = 'home',
  ABOUT = 'about',
  GALLERY = 'gallery',
  PROCESS = 'process',
  AI_ASSISTANT = 'assistant', // New AI feature
  CONTACT = 'contact',
}

export interface NavItem {
  label: string;
  href: SectionId;
}

// Gemini Types
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}