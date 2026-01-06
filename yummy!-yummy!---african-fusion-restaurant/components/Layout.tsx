
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, Twitter, Phone, MapPin } from 'lucide-react';
import { useAppStore } from '../store';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { settings } = useAppStore();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Menu', path: '/menu' },
    { label: 'About', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Reservations', path: '/reservations' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <nav className="bg-earth sticky top-0 z-50 shadow-lg border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-black text-white tracking-tighter">
                YUMMY!<span className="text-neon neon-accent ml-1">YUMMY!</span>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-neon ${
                      isActive ? 'text-neon border-b-2 border-neon pb-1' : 'text-stone-300'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/reservations"
                className="bg-neon text-earth px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-all transform hover:scale-105"
              >
                Book a Table
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-stone-300 hover:text-white p-2"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-earth border-t border-stone-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-base font-medium ${
                      isActive ? 'bg-stone-800 text-neon' : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-earth text-white pt-16 pb-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <Link to="/" className="text-2xl font-black tracking-tighter">
                YUMMY!<span className="text-neon neon-accent ml-1">YUMMY!</span>
              </Link>
              <p className="text-stone-400 text-sm leading-relaxed">
                Celebrating the vibrant heart of Africa through modern fusion cuisine. 
                Experience a symphony of bold flavors and traditional heritage.
              </p>
              <div className="flex space-x-4">
                <a href={settings.socials.instagram} className="text-stone-400 hover:text-neon transition-colors"><Instagram size={20} /></a>
                <a href={settings.socials.facebook} className="text-stone-400 hover:text-neon transition-colors"><Facebook size={20} /></a>
                <a href={settings.socials.twitter} className="text-stone-400 hover:text-neon transition-colors"><Twitter size={20} /></a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-serif mb-6 text-white underline decoration-neon decoration-2 underline-offset-8">Quick Links</h3>
              <ul className="space-y-3">
                {navItems.map(item => (
                  <li key={item.path}><Link to={item.path} className="text-stone-400 hover:text-neon text-sm transition-colors">{item.label}</Link></li>
                ))}
                <li><Link to="/privacy" className="text-stone-400 hover:text-neon text-sm transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-serif mb-6 text-white underline decoration-neon decoration-2 underline-offset-8">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 text-sm text-stone-400">
                  <MapPin size={18} className="text-neon shrink-0" />
                  <span>{settings.address}</span>
                </li>
                <li className="flex items-center space-x-3 text-sm text-stone-400">
                  <Phone size={18} className="text-neon shrink-0" />
                  <span>{settings.phone}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-serif mb-6 text-white underline decoration-neon decoration-2 underline-offset-8">Opening Hours</h3>
              <ul className="space-y-2 text-sm text-stone-400">
                {settings.openingHours.map(hour => (
                  <li key={hour.day} className="flex justify-between">
                    <span>{hour.day}</span>
                    <span>{hour.isClosed ? 'Closed' : `${hour.open} - ${hour.close}`}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 text-center text-xs text-stone-500">
            © {new Date().getFullYear()} Yummy! Yummy! African Fusion. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
