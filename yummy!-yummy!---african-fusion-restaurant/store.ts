
import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem, Reservation, ContactInquiry, BlogPost, SiteSettings } from './types';
import { INITIAL_MENU, INITIAL_POSTS, INITIAL_SETTINGS } from './data';

interface AppContextType {
  menu: MenuItem[];
  reservations: Reservation[];
  inquiries: ContactInquiry[];
  posts: BlogPost[];
  settings: SiteSettings;
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  addReservation: (res: Omit<Reservation, 'id' | 'status' | 'createdAt'>) => void;
  updateReservationStatus: (id: string, status: Reservation['status']) => void;
  addInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;
  updateSettings: (settings: SiteSettings) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menu, setMenu] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('yy_menu');
    return saved ? JSON.parse(saved) : INITIAL_MENU;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('yy_reservations');
    return saved ? JSON.parse(saved) : [];
  });

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => {
    const saved = localStorage.getItem('yy_inquiries');
    return saved ? JSON.parse(saved) : [];
  });

  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('yy_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('yy_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  useEffect(() => localStorage.setItem('yy_menu', JSON.stringify(menu)), [menu]);
  useEffect(() => localStorage.setItem('yy_reservations', JSON.stringify(reservations)), [reservations]);
  useEffect(() => localStorage.setItem('yy_inquiries', JSON.stringify(inquiries)), [inquiries]);
  useEffect(() => localStorage.setItem('yy_posts', JSON.stringify(posts)), [posts]);
  useEffect(() => localStorage.setItem('yy_settings', JSON.stringify(settings)), [settings]);

  const addMenuItem = (item: MenuItem) => setMenu([...menu, item]);
  const updateMenuItem = (item: MenuItem) => setMenu(menu.map(m => m.id === item.id ? item : m));
  const deleteMenuItem = (id: string) => setMenu(menu.filter(m => m.id !== id));

  const addReservation = (res: Omit<Reservation, 'id' | 'status' | 'createdAt'>) => {
    const newRes: Reservation = {
      ...res,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setReservations([newRes, ...reservations]);
  };

  const updateReservationStatus = (id: string, status: Reservation['status']) => {
    setReservations(reservations.map(r => r.id === id ? { ...r, status } : r));
  };

  const addInquiry = (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => {
    const newInquiry: ContactInquiry = {
      ...inquiry,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setInquiries([newInquiry, ...inquiries]);
  };

  const updateSettings = (newSettings: SiteSettings) => setSettings(newSettings);

  // Replaced JSX with React.createElement to fix syntax errors in store.ts because JSX is only supported in .tsx files
  return React.createElement(AppContext.Provider, {
    value: {
      menu,
      reservations,
      inquiries,
      posts,
      settings,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      addReservation,
      updateReservationStatus,
      addInquiry,
      updateSettings
    }
  }, children);
};

export const useAppStore = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore must be used within AppProvider');
  return context;
};
