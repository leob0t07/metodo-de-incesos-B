export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  category: string;
  intention: string;
  herbs: string[];
  aromaNote: string;
  format: string;
}

export interface DeliverableItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
  iconName: string;
}

export interface BonusItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  type: 'hobby' | 'presente' | 'renda';
  tag: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  highlight: string;
  avatar: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OrderBumpItem {
  id: string;
  title: string;
  price: number;
  priceFormatted: string;
  description: string;
  highlight: string;
  badge: string;
}
