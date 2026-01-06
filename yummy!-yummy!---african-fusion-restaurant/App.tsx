
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store';
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Reservations from './pages/Reservations';
import Contact from './pages/Contact';
import AdminDashboard from './pages/Admin/Dashboard';
import AIAssistant from './components/AIAssistant';
import WhatsAppButton from './components/WhatsAppButton';

// Placeholder Pages
const About = () => (
  <Layout>
    <div className="py-24 max-w-4xl mx-auto px-4">
      <h1 className="text-4xl md:text-5xl font-black mb-8">About Our <span className="text-amber-600">Journey</span></h1>
      <p className="text-stone-600 leading-relaxed mb-10 text-lg">
        Yummy! Yummy! was founded in 2020 with a single vision: to bring the incredible diversity of African cuisine to a global stage, reimagined through the lens of modern fusion.
      </p>
      <div className="relative h-[400px] mb-12">
        <img 
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1200" 
          className="w-full h-full object-cover rounded-3xl shadow-2xl" 
          alt="Restaurant Interior Atmosphere" 
        />
        <div className="absolute -bottom-6 -right-6 bg-neon p-8 rounded-3xl shadow-xl hidden md:block">
          <p className="text-earth font-black text-2xl">EST. 2020</p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
           <p className="text-stone-600 leading-relaxed mb-6">
            Led by Executive Chef Amara Okonkwo, our team explores the intersections between traditional techniques like clay-pot cooking and modern molecular gastronomy. We source our spices directly from family cooperatives in West and East Africa, ensuring every pinch tells a story of the soil it came from.
          </p>
          <p className="text-stone-600 leading-relaxed">
            From the bustling spice markets of Lagos to the refined dining halls of London and New York, our flavors are a passport to the continent.
          </p>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600" 
          className="rounded-3xl shadow-lg" 
          alt="Fresh Spices and Ingredients" 
        />
      </div>
    </div>
  </Layout>
);

const Blog = () => (
  <Layout>
    <div className="py-24 max-w-7xl mx-auto px-4">
      <h1 className="text-4xl font-black mb-12">Latest Stories & <span className="text-neon neon-accent">Events</span></h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {[
          {
            title: "Summer Night Beats & Bites",
            excerpt: "Join us every Friday night for live Afro-beat performances and our exclusive late-night fusion menu.",
            image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
            category: "Event"
          },
          {
            title: "The Secrets of Suya Spice",
            excerpt: "Chef Amara reveals the complex 12-spice blend that makes our Suya Prawn Tacos legendary.",
            image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=800",
            category: "Cooking"
          }
        ].map((post, i) => (
          <div key={i} className="group">
            <div className="relative h-80 rounded-3xl overflow-hidden mb-6 shadow-lg">
              <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" alt={post.title} />
              <div className="absolute top-6 left-6">
                <span className="text-neon bg-earth px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-xl">
                  {post.category}
                </span>
              </div>
            </div>
            <h2 className="text-3xl font-serif font-black mb-4 group-hover:text-amber-600 transition-colors">{post.title}</h2>
            <p className="text-stone-500 leading-relaxed mb-6 text-lg">{post.excerpt}</p>
            <button className="text-amber-600 font-bold hover:underline flex items-center gap-2">
              Read Full Story <ChevronRight size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  </Layout>
);

const ChevronRight = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

const Privacy = () => (
  <Layout>
    <div className="py-24 max-w-3xl mx-auto px-4 text-stone-600">
      <h1 className="text-4xl font-black text-earth mb-8">Privacy Policy</h1>
      <p className="mb-4">Your privacy is important to us. It is Yummy! Yummy!'s policy to respect your privacy regarding any information we may collect from you across our website.</p>
      <h2 className="text-xl font-bold text-earth mt-8 mb-4">1. Data Collection</h2>
      <p>We only ask for personal information when we truly need it to provide a service to you, such as making a reservation or responding to an inquiry.</p>
      <h2 className="text-xl font-bold text-earth mt-8 mb-4">2. Data Security</h2>
      <p>We protect stored data within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use, or modification.</p>
    </div>
  </Layout>
);

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/menu" element={<Layout><Menu /></Layout>} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        <AIAssistant />
        <WhatsAppButton />
      </Router>
    </AppProvider>
  );
};

export default App;
