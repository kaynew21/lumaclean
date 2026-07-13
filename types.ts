export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  basePrice: number;
  durationHours: number;
  features: string[];
  image?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  tag: 'professional' | 'family' | 'homeowner' | 'airbnb' | 'office';
  avatar: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingState {
  serviceId: string;
  frequency: 'once' | 'weekly' | 'biweekly' | 'monthly';
  sizeBedrooms: number;
  sizeBathrooms: number;
  addOns: string[];
  date: string;
  timeSlot: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}
