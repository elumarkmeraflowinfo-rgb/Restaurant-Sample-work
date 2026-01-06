
import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Calendar, Users, Clock, Mail, Phone, User, CheckCircle2 } from 'lucide-react';

const Reservations: React.FC = () => {
  const { addReservation, settings } = useAppStore();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReservation(formData);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
        <div className="max-w-md w-full bg-white p-12 rounded-3xl shadow-2xl text-center border border-stone-100">
          <div className="w-20 h-20 bg-neon/20 text-neon flex items-center justify-center rounded-full mx-auto mb-8">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-black mb-4">Table Requested!</h2>
          <p className="text-stone-600 mb-8 leading-relaxed">
            Thank you, <strong>{formData.name}</strong>. We've received your request for <strong>{formData.guests} guests</strong> on <strong>{formData.date}</strong>. 
            Our team will confirm your booking via email shortly.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full bg-earth text-white py-4 rounded-full font-bold hover:bg-stone-800 transition-all"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">Experience the magic</span>
            <h1 className="text-5xl md:text-6xl font-black mt-4 mb-8 leading-tight">Book Your <span className="text-neon neon-accent">Table</span></h1>
            <p className="text-lg text-stone-600 mb-10 leading-relaxed">
              Join us for an unforgettable dining experience. Whether it's an intimate date, a family celebration, or a corporate lunch, we provide the perfect setting.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-2xl shadow-md"><Clock className="text-neon" /></div>
                <div>
                  <h4 className="font-bold text-lg">Opening Hours</h4>
                  <p className="text-stone-500 text-sm">Mon-Thu: 12 PM - 10 PM<br />Fri-Sun: 11 AM - 12 AM</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-2xl shadow-md"><Phone className="text-neon" /></div>
                <div>
                  <h4 className="font-bold text-lg">Direct Booking</h4>
                  <p className="text-stone-500 text-sm">Need a table for 10+ people?<br />Call us directly at {settings.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-stone-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 block">Your Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-stone-50 border-0 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-neon transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 block">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-stone-50 border-0 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-neon transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 block">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <input 
                        required
                        type="tel" 
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-stone-50 border-0 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-neon transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 block">Number of Guests</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <select 
                        value={formData.guests}
                        onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                        className="w-full bg-stone-50 border-0 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-neon appearance-none transition-all"
                      >
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 block">Preferred Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <input 
                        required
                        type="date" 
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={e => setFormData({...formData, date: e.target.value})}
                        className="w-full bg-stone-50 border-0 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-neon transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 block">Preferred Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <input 
                        required
                        type="time" 
                        value={formData.time}
                        onChange={e => setFormData({...formData, time: e.target.value})}
                        className="w-full bg-stone-50 border-0 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-neon transition-all"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-earth text-neon py-5 rounded-2xl font-black text-lg shadow-xl hover:shadow-neon/20 transform hover:-translate-y-0.5 transition-all mt-6"
                >
                  Confirm Reservation Request
                </button>
                <p className="text-center text-xs text-stone-400 mt-4">
                  * Submission of this form is a request only. We will contact you to confirm.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
