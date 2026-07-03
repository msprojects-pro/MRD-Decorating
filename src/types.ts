export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  details: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'painting' | 'media-walls' | 'renovations' | 'maintenance';
  categoryLabel: string;
  imageUrl: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  service: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  email: string;
  service: string;
  details: string;
  timeframe: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
