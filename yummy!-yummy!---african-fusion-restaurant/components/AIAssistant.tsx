
import React, { useState, useEffect } from 'react';
import { MessageSquare, X, Send, User, Bot, Utensils, Calendar, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ role: 'bot', text: "Welcome to Yummy! Yummy! I'm your fusion flavor guide. How can I help you today?" }]);
    }
  }, [isOpen]);

  const handleAction = (action: string) => {
    if (action === 'menu') {
      navigate('/menu');
      setMessages(prev => [...prev, { role: 'user', text: 'Show me the menu' }, { role: 'bot', text: 'Taking you to our flavor catalog right now!' }]);
    } else if (action === 'book') {
      navigate('/reservations');
      setMessages(prev => [...prev, { role: 'user', text: 'I want to book a table' }, { role: 'bot', text: 'Great choice! Let\'s get your spot secured.' }]);
    } else if (action === 'contact') {
      navigate('/contact');
      setMessages(prev => [...prev, { role: 'user', text: 'Help me with something else' }, { role: 'bot', text: 'I\'m ready to help. You can also visit our contact page.' }]);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: 'You are a helpful, vibrant AI assistant for "Yummy! Yummy!", a modern African Fusion restaurant. Be concise, warm, and encourage users to try signature dishes like Jollof Arancini or Suya Prawn Tacos. If they want to book, tell them to use the Book a Table button.',
        },
      });
      setMessages(prev => [...prev, { role: 'bot', text: response.text || "I'm a bit lost in the flavors, can you repeat that?" }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "I'm having a little connection issue. Try one of the quick buttons below!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[350px] sm:w-[400px] h-[550px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-stone-100 transform transition-all animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-earth p-5 text-white flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-neon rounded-full flex items-center justify-center text-earth">
                <Bot size={24} />
              </div>
              <div>
                <h3 className="font-bold">Yummy! Assistant</h3>
                <span className="text-[10px] text-neon uppercase tracking-widest font-black">Fusion Guide</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-stone-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' ? 'bg-earth text-white rounded-tr-none' : 'bg-white text-stone-800 shadow-sm border border-stone-100 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-100 rounded-tl-none flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}

            {messages.length < 5 && (
              <div className="grid grid-cols-1 gap-2 mt-4">
                <button onClick={() => handleAction('menu')} className="flex items-center space-x-3 bg-white hover:bg-neon/10 border border-stone-200 p-3 rounded-xl transition-all text-left group">
                  <Utensils size={18} className="text-amber-600" />
                  <span className="text-sm font-bold group-hover:text-earth">See Today's Menu</span>
                </button>
                <button onClick={() => handleAction('book')} className="flex items-center space-x-3 bg-white hover:bg-neon/10 border border-stone-200 p-3 rounded-xl transition-all text-left group">
                  <Calendar size={18} className="text-neon" />
                  <span className="text-sm font-bold group-hover:text-earth">Book a Table</span>
                </button>
                <button onClick={() => handleAction('contact')} className="flex items-center space-x-3 bg-white hover:bg-neon/10 border border-stone-200 p-3 rounded-xl transition-all text-left group">
                  <Phone size={18} className="text-stone-400" />
                  <span className="text-sm font-bold group-hover:text-earth">Contact Information</span>
                </button>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-stone-100">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="w-full bg-stone-100 border-0 rounded-2xl pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-neon"
              />
              <button onClick={handleSend} className="absolute right-2 top-1/2 -translate-y-1/2 bg-earth text-neon p-2 rounded-xl">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-earth text-neon p-4 rounded-full shadow-2xl hover:scale-110 transition-all group relative"
        >
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
          <MessageSquare size={28} />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-earth px-4 py-2 rounded-xl text-xs font-black shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Chat with our Assistant
          </span>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
