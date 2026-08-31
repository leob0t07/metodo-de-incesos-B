export type PlanType = 'completo' | 'essencial' | 'completo_downsell';

export interface PlanDetails {
  id: PlanType;
  name: string;
  badge?: string;
  price: string;
  originalPrice?: string;
  monthlyRef?: string;
  highlight: boolean;
  features: {
    title: string;
    included: boolean;
  }[];
  ctaText: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  avatar: string;
  stars: number;
  highlightQuote: string;
  fullQuote: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Deliverable {
  number: string;
  title: string;
  description: string;
  tag: string;
}
