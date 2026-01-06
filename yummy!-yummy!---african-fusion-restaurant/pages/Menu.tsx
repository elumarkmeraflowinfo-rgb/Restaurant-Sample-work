
import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Category } from '../types';

const Menu: React.FC = () => {
  const { menu } = useAppStore();
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const categories: (Category | 'All')[] = ['All', 'Fusion Specials', 'Starters', 'Main Courses', 'Desserts', 'Drinks'];

  const filteredMenu = activeCategory === 'All' 
    ? menu 
    : menu.filter(item => item.category === activeCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* Banner */}
      <div className="bg-earth py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover opacity-30" 
            alt="Menu Banner Background" 
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">Our <span className="text-neon neon-accent">Menu</span></h1>
          <p className="text-stone-300 max-w-xl mx-auto">A culinary dialogue between heritage and innovation. Curated by Chef Amara.</p>
        </div>
      </div>

      {/* Categories */}
      <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b border-stone-100 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-nowrap overflow-x-auto pb-2 sm:pb-0 sm:justify-center gap-2 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat 
                    ? 'bg-earth text-neon shadow-lg' 
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {filteredMenu.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredMenu.map(item => (
              <div key={item.id} className="group flex flex-col">
                <div className="relative h-72 rounded-3xl overflow-hidden mb-6 shadow-lg">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {item.isRecommended && (
                    <div className="absolute top-4 left-4 bg-neon text-earth px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                      Chef's Choice
                    </div>
                  )}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-2xl shadow-xl">
                    <span className="font-black text-earth">${item.price}</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-serif font-black">{item.name}</h3>
                  </div>
                  <p className="text-stone-500 text-sm leading-relaxed mb-4">{item.description}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-stone-100 text-stone-400 rounded">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-stone-400">
            No items found in this category. Check back soon!
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="bg-stone-50 py-24 text-center">
        <h2 className="text-3xl font-black mb-6">Hungry Yet?</h2>
        <a href="/reservations" className="inline-block bg-earth text-white px-12 py-4 rounded-full font-black hover:bg-stone-800 transition-all shadow-xl">
          Secure Your Table
        </a>
      </div>
    </div>
  );
};

export default Menu;
