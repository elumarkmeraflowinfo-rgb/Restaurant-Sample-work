
import { MenuItem, BlogPost, SiteSettings } from './types';

export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Jollof Arancini',
    description: 'A fusion of West African Jollof rice rolled into crispy Italian-style rice balls, served with a spicy shito-infused aioli.',
    price: 14,
    category: 'Fusion Specials',
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&q=80&w=800',
    isRecommended: true
  },
  {
    id: '2',
    name: 'Berbere Spiced Ribeye',
    description: '250g premium flame-grilled steak rubbed with authentic Ethiopian Berbere spices, served with crispy cassava fries and house chimichurri.',
    price: 34,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    isRecommended: true
  },
  {
    id: '3',
    name: 'Suya Prawn Tacos',
    description: 'Grilled tiger prawns seasoned with Northern Nigerian Suya (peanut) spice, mango slaw, and avocado lime cream in soft corn tortillas.',
    price: 18,
    category: 'Fusion Specials',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=800',
    isRecommended: false
  },
  {
    id: '4',
    name: 'Piri Piri Glazed Half Chicken',
    description: 'Succulent chicken marinated for 24 hours in our signature Mozambican-style bird\'s eye chili glaze, chargrilled to perfection.',
    price: 26,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=800',
    isRecommended: true
  },
  {
    id: '5',
    name: 'Zanzibar Seafood Platter',
    description: 'A feast of grilled lobster tail, tiger prawns, and calamari tossed in a fragrant cloves and coconut spice blend.',
    price: 48,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1551731359-5b3cfc263c96?auto=format&fit=crop&q=80&w=800',
    isRecommended: false
  },
  {
    id: '6',
    name: 'Egusi Gnocchi',
    description: 'Fluffy potato gnocchi tossed in a rich, nutty melon seed sauce with wild spinach and sun-dried tomatoes.',
    price: 24,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800',
    isRecommended: true
  },
  {
    id: '7',
    name: 'Hibiscus Gin Fizz',
    description: 'Artisanal gin infused with dried Nigerian Zobo (Hibiscus) flowers, topped with lime, mint, and sparkling water.',
    price: 15,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800',
    isRecommended: true
  },
  {
    id: '8',
    name: 'Palm Wine Spritz',
    description: 'A refreshing blend of traditional palm wine, elderflower liqueur, and chilled Prosecco garnished with orange peel.',
    price: 14,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1536935338212-3b6abf17707e?auto=format&fit=crop&q=80&w=800',
    isRecommended: false
  },
  {
    id: '9',
    name: 'Plantain Tarte Tatin',
    description: 'Caramelized sweet plantains on butter puff pastry with a hint of warm ginger and house-made coconut ice cream.',
    price: 12,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800',
    isRecommended: false
  }
];

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of African Fusion',
    excerpt: 'Discover how we blend traditional spices from the Motherland with modern culinary techniques.',
    content: 'Full story about our culinary journey...',
    author: 'Chef Amara',
    date: '2024-05-15',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200',
    category: 'Story'
  },
  {
    id: '2',
    title: 'New Summer Cocktails',
    excerpt: 'Introducing our Hibiscus Margarita and Palm Wine Spritz. Perfect for those warm city evenings.',
    content: 'Full details on our cocktail menu...',
    author: 'Bar Manager Sam',
    date: '2024-06-01',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=1200',
    category: 'Menu'
  }
];

export const INITIAL_SETTINGS: SiteSettings = {
  restaurantName: 'Yummy! Yummy!',
  tagline: 'Taste the Flavors of Africa',
  primaryColor: '#2D1B14',
  accentColor: '#00F3FF',
  contactEmail: 'hello@yummyyummy.com',
  phone: '+1 (555) 123-4567',
  whatsappNumber: '15551234567',
  address: '123 Savanna Street, Fusion District, NY 10001',
  socials: {
    instagram: 'https://instagram.com/yummyyummy',
    facebook: 'https://facebook.com/yummyyummy',
    twitter: 'https://twitter.com/yummyyummy'
  },
  openingHours: [
    { day: 'Monday', open: '12:00', close: '22:00', isClosed: false },
    { day: 'Tuesday', open: '12:00', close: '22:00', isClosed: false },
    { day: 'Wednesday', open: '12:00', close: '22:00', isClosed: false },
    { day: 'Thursday', open: '12:00', close: '23:00', isClosed: false },
    { day: 'Friday', open: '12:00', close: '00:00', isClosed: false },
    { day: 'Saturday', open: '11:00', close: '00:00', isClosed: false },
    { day: 'Sunday', open: '11:00', close: '21:00', isClosed: false }
  ]
};
