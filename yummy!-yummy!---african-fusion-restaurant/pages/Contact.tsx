
import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const { addInquiry, settings } = useAppStore();
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addInquiry(formData);
    setSent(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Header */}
      <div className="bg-earth py-24 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">Get in <span className="text-neon neon-accent">Touch</span></h1>
          <p className="text-stone-300 max-w-xl mx-auto">Have a question? Special event planning? Just want to say hello? We're here for you.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-100">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-xl mb-2">Visit Us</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{settings.address}</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-100">
              <div className="w-12 h-12 bg-neon/10 text-neon rounded-2xl flex items-center justify-center mb-6">
                <Phone size={24} />
              </div>
              <h3 className="font-bold text-xl mb-2">Call Us</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{settings.phone}</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-100">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Mail size={24} />
              </div>
              <h3 className="font-bold text-xl mb-2">Email Us</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{settings.contactEmail}</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-stone-100">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <Send size={32} />
                </div>
                <h3 className="text-3xl font-black mb-4">Message Sent!</h3>
                <p className="text-stone-500 mb-8">We've received your inquiry and will get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSent(false)}
                  className="bg-earth text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition-all"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-3xl font-black mb-8 flex items-center gap-3">
                  <MessageSquare className="text-neon" /> Write to Us
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700">Name</label>
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-stone-50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-neon transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700">Email</label>
                    <input 
                      required
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-stone-50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-neon transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">Subject</label>
                  <input 
                    required
                    type="text" 
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-stone-50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-neon transition-all"
                    placeholder="What is this about?"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">Message</label>
                  <textarea 
                    required
                    rows={6}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-stone-50 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-neon transition-all resize-none"
                    placeholder="Tell us more..."
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-earth text-neon py-5 rounded-2xl font-black text-lg shadow-xl hover:shadow-neon/20 transition-all">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 w-full h-96 bg-stone-200 rounded-3xl overflow-hidden relative shadow-inner">
          <div className="absolute inset-0 flex items-center justify-center flex-col p-8 text-center">
            <MapPin size={48} className="text-stone-400 mb-4" />
            <h4 className="font-bold text-xl text-stone-600 mb-2">Interactive Map Loading...</h4>
            <p className="text-stone-500 max-w-sm">We are located at {settings.address}. Use the map to find the best route to our fusion paradise.</p>
          </div>
          {/* Real Map Integration would go here */}
          <div className="w-full h-full bg-[url('https://picsum.photos/seed/map/1200/400')] opacity-50 bg-cover bg-center"></div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
