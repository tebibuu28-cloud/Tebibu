
export interface NavItem {
  label: string;
  href: string;
}

export interface ClassItem {
  id: string;
  title: string;
  description: string;
  image: string;
  trainer: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  image: string;
  bio: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
