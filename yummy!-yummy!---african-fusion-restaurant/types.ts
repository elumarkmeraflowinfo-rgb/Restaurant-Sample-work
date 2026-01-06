
export type Category = 'Starters' | 'Main Courses' | 'Desserts' | 'Drinks' | 'Fusion Specials';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  isRecommended: boolean;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
}

export interface OpeningHours {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
}

export interface SiteSettings {
  restaurantName: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  contactEmail: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  socials: {
    instagram: string;
    facebook: string;
    twitter: string;
  };
  openingHours: OpeningHours[];
}
