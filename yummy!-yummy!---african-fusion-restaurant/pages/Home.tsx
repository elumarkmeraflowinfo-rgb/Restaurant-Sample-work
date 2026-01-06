
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, Clock, MapPin, CheckCircle } from 'lucide-react';
import { useAppStore } from '../store';

const Home: React.FC = () => {
  const { menu, settings } = useAppStore();
  const featuredDishes = menu.filter(item => item.isRecommended).slice(0, 3);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center bg-earth overflow-hidden">
        <div className="absolute inset-0">
           <img 
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1920" 
            alt="Vibrant African Cuisine Spread" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-earth via-earth/80 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-neon uppercase bg-stone-800/80 rounded-full border border-neon/30">
              Award-Winning African Fusion
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Taste the <span className="text-neon neon-accent">Flavors</span> of Africa
            </h1>
            <p className="text-lg md:text-xl text-stone-300 mb-10 leading-relaxed max-w-xl">
              Experience a modern culinary journey that blends traditional heritage with contemporary fusion techniques. From Suya Tacos to Berbere Steak.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/reservations" 
                className="bg-neon text-earth px-8 py-4 rounded-full font-black text-center text-lg hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all transform hover:-translate-y-1"
              >
                Book a Table
              </Link>
              <Link 
                to="/menu" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-black text-center text-lg hover:bg-white/20 transition-all"
              >
                Explore Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Chef's <span className="text-amber-600">Recommendations</span></h2>
            <div className="w-24 h-1.5 bg-neon mx-auto rounded-full mb-6"></div>
            <p className="text-stone-600 max-w-2xl mx-auto">Selected signature dishes that capture the true essence of our African Fusion philosophy.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map(dish => (
              <div key={dish.id} className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-stone-100">
                <div className="relative h-64 overflow-hidden">
                  <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-earth text-neon px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    ${dish.price}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-serif font-black mb-3">{dish.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-6 flex-grow">{dish.description}</p>
                  <Link to="/menu" className="flex items-center text-amber-600 font-bold hover:text-amber-700 transition-colors">
                    View in Menu <ChevronRight size={18} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-neon/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl" />
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg mt-8 h-80 object-cover" alt="Art of Plating" />
                <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg h-80 object-cover" alt="Chef Amara at Work" />
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6 leading-tight">Authentic Heritage <br /><span className="text-neon neon-accent">Modern Plate</span></h2>
              <p className="text-stone-600 mb-8 leading-relaxed text-lg">
                At Yummy! Yummy!, we believe food is a universal language. Our journey began in the bustling spice markets of Lagos and the diverse kitchens of Johannesburg, bringing together the boldest flavors of the continent with global culinary techniques.
              </p>
              <div className="space-y-4 mb-10">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-neon" size={24} />
                  <span className="font-medium text-stone-800">Sustainably sourced local ingredients</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-neon" size={24} />
                  <span className="font-medium text-stone-800">Award-winning Chef Amara’s vision</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-neon" size={24} />
                  <span className="font-medium text-stone-800">Vibrant, welcoming atmosphere</span>
                </div>
              </div>
              <Link to="/about" className="inline-block border-2 border-earth text-earth font-black px-10 py-4 rounded-full hover:bg-earth hover:text-white transition-all">
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-earth text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">What Our <span className="text-neon neon-accent">Guests Say</span></h2>
            <div className="flex justify-center space-x-1 mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} fill="#00F3FF" className="text-neon" size={24} />)}
            </div>
            <p className="text-stone-400">4.9/5 Average based on 1,200+ Google Reviews</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah J.", text: "The Suya Prawn Tacos are a game changer! Best fusion spot in the city hands down.", role: "Local Foodie" },
              { name: "Marcus T.", text: "Chef Amara has created something truly special. The atmosphere is as vibrant as the food.", role: "Tourist" },
              { name: "Elena R.", text: "Incredible service and even better food. The Jollof Arancini is a must-try!", role: "Professional Diner" }
            ].map((review, idx) => (
              <div key={idx} className="bg-stone-800/50 p-8 rounded-3xl border border-stone-700 backdrop-blur-sm">
                <p className="italic text-stone-300 mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-stone-700 flex items-center justify-center font-bold text-neon">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold">{review.name}</h4>
                    <span className="text-xs text-stone-500 uppercase tracking-widest">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">Common <span className="text-amber-600">Questions</span></h2>
            <p className="text-stone-600">Everything you need to know before visiting us.</p>
          </div>
          <div className="space-y-6">
            {[
              { q: "Do you have vegan options?", a: "Yes! Many of our fusion dishes like the Egusi Gnocchi can be made vegan upon request. We have a dedicated plant-based section in our full menu." },
              { q: "Is there parking available?", a: "Street parking is available on Savanna Street, and there is a secure valet parking service available every evening from 6 PM." },
              { q: "Do I need a reservation?", a: "While we welcome walk-ins, we highly recommend booking a table in advance, especially for weekend dinner service." }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                <h4 className="font-bold text-lg mb-2 text-stone-800">{faq.q}</h4>
                <p className="text-stone-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
