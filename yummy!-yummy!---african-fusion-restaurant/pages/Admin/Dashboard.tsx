
import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../store';
import { 
  Utensils, 
  CalendarCheck, 
  Settings as SettingsIcon, 
  MessageCircle,
  Plus,
  Trash2,
  Check,
  X,
  Edit,
  LogOut,
  Image as ImageIcon,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  AlertTriangle
} from 'lucide-react';
import { Category, SiteSettings, MenuItem } from '../../types';
import { GoogleGenAI } from "@google/genai";

const AdminDashboard: React.FC = () => {
  const { 
    menu, reservations, inquiries, settings, 
    addMenuItem, updateMenuItem, deleteMenuItem, 
    updateReservationStatus, updateSettings 
  } = useAppStore();
  
  const [activeTab, setActiveTab] = useState<'reservations' | 'menu' | 'inquiries' | 'settings'>('reservations');
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [showConfirm, setShowConfirm] = useState<{ type: string; id: string } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [newItem, setNewItem] = useState({
    name: '', price: 0, category: 'Fusion Specials' as Category, description: '', image: '', isRecommended: false
  });

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());

  const handleAddMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      updateMenuItem({ ...newItem, id: editingItem.id });
    } else {
      addMenuItem({ ...newItem, id: Math.random().toString(36).substr(2, 9) });
    }
    setShowAddMenu(false);
    setEditingItem(null);
    setNewItem({ name: '', price: 0, category: 'Fusion Specials', description: '', image: '', isRecommended: false });
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setNewItem(item);
    setShowAddMenu(true);
  };

  const handleGenerateImage = async () => {
    if (!newItem.name && !newItem.description) {
      alert("Please provide a name or description first so I know what to generate!");
      return;
    }
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `A professional food photography shot of ${newItem.name || 'a delicious dish'}: ${newItem.description || 'African fusion cuisine'}. 4k, gourmet lighting, appetizing.`;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          imageConfig: { aspectRatio: "1:1" }
        }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setNewItem(prev => ({ ...prev, image: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}` }));
          break;
        }
      }
    } catch (err) {
      console.error(err);
      alert("Failed to generate image. Ensure your API key has Image Gen permissions.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Calendar Logic
  const daysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const renderCalendar = () => {
    const days = [];
    const totalDays = daysInMonth(currentDate.getMonth(), currentDate.getFullYear());
    const startOffset = firstDayOfMonth(currentDate.getMonth(), currentDate.getFullYear());

    for (let i = 0; i < startOffset; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 bg-stone-50 border border-stone-100 opacity-50"></div>);
    }

    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayReservations = reservations.filter(r => r.date === dateStr);
      
      days.push(
        <div key={d} className="h-24 bg-white border border-stone-100 p-2 overflow-y-auto">
          <div className="font-bold text-xs text-stone-400 mb-1">{d}</div>
          {dayReservations.map(r => (
            <div key={r.id} className={`text-[10px] px-1.5 py-0.5 rounded mb-1 truncate font-bold ${
              r.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
              r.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
            }`}>
              {r.time} - {r.guests}p - {r.name}
            </div>
          ))}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-earth text-white p-6 shrink-0 relative z-40">
        <div className="text-2xl font-black mb-12 tracking-tighter">
          YY <span className="text-neon neon-accent">ADMIN</span>
        </div>
        <nav className="space-y-2">
          {[
            { id: 'reservations', label: 'Reservations', icon: CalendarCheck },
            { id: 'menu', label: 'Menu Manager', icon: Utensils },
            { id: 'inquiries', label: 'Inquiries', icon: MessageCircle },
            { id: 'settings', label: 'Site Settings', icon: SettingsIcon },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id ? 'bg-neon text-earth shadow-[0_0_15px_rgba(0,243,255,0.3)]' : 'text-stone-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Panel */}
      <main className="flex-grow p-4 md:p-10 overflow-y-auto pb-32">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black capitalize">{activeTab}</h1>
            <p className="text-stone-500 text-sm">Real-time management for Yummy! Yummy!</p>
          </div>
          {activeTab === 'menu' && (
            <button 
              onClick={() => { setEditingItem(null); setNewItem({ name: '', price: 0, category: 'Fusion Specials', description: '', image: '', isRecommended: false }); setShowAddMenu(true); }}
              className="bg-earth text-neon px-6 py-2.5 rounded-xl font-bold flex items-center space-x-2 shadow-lg hover:scale-105 transition-all"
            >
              <Plus size={20} />
              <span>Add New Dish</span>
            </button>
          )}
        </header>

        {/* Content Tabs */}
        <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
          {activeTab === 'reservations' && (
            <div>
              <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
                <h2 className="font-bold flex items-center gap-2"><CalendarCheck className="text-neon" size={20}/> Reservation Calendar</h2>
                <div className="flex items-center space-x-4">
                  <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-2 hover:bg-white rounded-lg"><ChevronLeft size={20}/></button>
                  <span className="font-black text-sm uppercase tracking-widest">{currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                  <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-2 hover:bg-white rounded-lg"><ChevronRight size={20}/></button>
                </div>
              </div>
              <div className="grid grid-cols-7 border-b border-stone-100 bg-stone-50 text-[10px] font-black uppercase tracking-tighter text-stone-400 text-center py-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day}>{day}</div>)}
              </div>
              <div className="grid grid-cols-7">
                {renderCalendar()}
              </div>

              <div className="p-6">
                <h2 className="font-bold mb-4">Pending Requests</h2>
                <div className="space-y-3">
                  {reservations.filter(r => r.status === 'pending').map(res => (
                    <div key={res.id} className="bg-amber-50/50 border border-amber-100 p-4 rounded-2xl flex justify-between items-center animate-pulse-slow">
                      <div>
                        <div className="font-bold text-earth">{res.name} <span className="text-stone-400 text-xs font-normal">({res.guests} Guests)</span></div>
                        <div className="text-xs text-stone-500 font-medium">{res.date} @ {res.time} • {res.phone}</div>
                      </div>
                      <div className="flex space-x-2">
                         <button onClick={() => updateReservationStatus(res.id, 'confirmed')} className="bg-green-500 text-white p-2 rounded-xl hover:bg-green-600 shadow-md"><Check size={18}/></button>
                         <button onClick={() => updateReservationStatus(res.id, 'cancelled')} className="bg-red-500 text-white p-2 rounded-xl hover:bg-red-600 shadow-md"><X size={18}/></button>
                      </div>
                    </div>
                  ))}
                  {reservations.filter(r => r.status === 'pending').length === 0 && <p className="text-center text-stone-400 text-sm py-4 italic">No pending requests at the moment.</p>}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'menu' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
              {menu.map(item => (
                <div key={item.id} className="group relative bg-stone-50 rounded-2xl overflow-hidden border border-stone-200 hover:border-neon transition-all">
                  <div className="h-44 overflow-hidden relative">
                    <img src={item.image} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" alt={item.name} />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                       <button onClick={() => handleEdit(item)} className="p-3 bg-white text-earth rounded-full hover:bg-neon hover:text-earth transition-all"><Edit size={20}/></button>
                       <button onClick={() => setShowConfirm({ type: 'delete_menu', id: item.id })} className="p-3 bg-white text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all"><Trash2 size={20}/></button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="text-amber-600 font-black">${item.price}</span>
                    </div>
                    <p className="text-stone-500 text-xs line-clamp-2 mb-3 h-8">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-black text-stone-400 bg-white px-2 py-0.5 rounded border border-stone-100">{item.category}</span>
                      {item.isRecommended && <Sparkles size={16} className="text-neon fill-neon" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="p-8 max-w-4xl grid md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <h3 className="font-black text-xl mb-4 text-earth">General Branding</h3>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">Restaurant Name</label>
                    <input value={settings.restaurantName} onChange={e => updateSettings({...settings, restaurantName: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-neon" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">Tagline</label>
                    <input value={settings.tagline} onChange={e => updateSettings({...settings, tagline: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-neon" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">WhatsApp Number (Digits only)</label>
                    <input value={settings.whatsappNumber} onChange={e => updateSettings({...settings, whatsappNumber: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-neon" placeholder="e.g. 15551234567" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">Address</label>
                    <textarea value={settings.address} onChange={e => updateSettings({...settings, address: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-neon h-24 resize-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="font-black text-xl mb-4 text-earth">Contact Info</h3>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">Admin Email</label>
                    <input value={settings.contactEmail} onChange={e => updateSettings({...settings, contactEmail: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-neon" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-stone-400 uppercase tracking-widest">Phone</label>
                    <input value={settings.phone} onChange={e => updateSettings({...settings, phone: e.target.value})} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-neon" />
                  </div>
                  <div className="grid grid-cols-1 gap-2 mt-4 p-4 bg-stone-50 rounded-2xl border border-stone-100">
                     <p className="text-[10px] font-bold text-stone-400 uppercase mb-2">Color Preview</p>
                     <div className="flex space-x-2">
                        <div className="w-10 h-10 rounded-lg shadow-inner" style={{ backgroundColor: settings.primaryColor }}></div>
                        <div className="w-10 h-10 rounded-lg shadow-inner border" style={{ backgroundColor: settings.accentColor }}></div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="p-6 space-y-4">
               {inquiries.length > 0 ? inquiries.map(inq => (
                 <div key={inq.id} className="bg-stone-50 p-6 rounded-3xl border border-stone-200 relative">
                   <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-black text-lg text-earth">{inq.name}</h4>
                        <p className="text-xs text-stone-400 font-bold uppercase">{inq.email} • {new Date(inq.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className="bg-neon text-earth px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">New Lead</span>
                   </div>
                   <p className="text-sm text-stone-700 leading-relaxed italic border-l-4 border-neon pl-4 py-2 bg-white/50 rounded-r-2xl">
                     <span className="font-black block text-xs uppercase mb-1">Subject: {inq.subject}</span>
                     "{inq.message}"
                   </p>
                 </div>
               )) : <div className="text-center py-20 text-stone-400 italic">No inquiries received yet.</div>}
            </div>
          )}
        </div>
      </main>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-earth/60 backdrop-blur-md">
           <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center border border-stone-100 transform transition-all animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle size={32} />
              </div>
              <h3 className="text-2xl font-black mb-2">Are you sure?</h3>
              <p className="text-stone-500 mb-8 text-sm">This action cannot be undone. You will lose this item permanently.</p>
              <div className="flex space-x-3">
                 <button 
                  onClick={() => {
                    if (showConfirm.type === 'delete_menu') deleteMenuItem(showConfirm.id);
                    setShowConfirm(null);
                  }}
                  className="flex-grow bg-red-500 text-white py-3 rounded-2xl font-black hover:bg-red-600 transition-all shadow-lg"
                 >
                   Yes, Delete
                 </button>
                 <button 
                  onClick={() => setShowConfirm(null)}
                  className="flex-grow bg-stone-100 text-stone-500 py-3 rounded-2xl font-black hover:bg-stone-200 transition-all"
                 >
                   Cancel
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Add Menu Modal */}
      {showAddMenu && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-earth/80 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
            {/* Image Preview Area */}
            <div className="md:w-1/2 bg-stone-100 relative min-h-[300px]">
              {newItem.image ? (
                <img src={newItem.image} className="w-full h-full object-cover" alt="Dish Preview" />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-stone-400 p-8 text-center">
                  <ImageIcon size={64} strokeWidth={1} className="mb-4" />
                  <p className="text-sm">No image provided or generated yet.</p>
                </div>
              )}
              {isGenerating && (
                <div className="absolute inset-0 bg-earth/60 backdrop-blur flex flex-col items-center justify-center text-white p-8 text-center">
                   <div className="w-12 h-12 border-4 border-neon border-t-transparent rounded-full animate-spin mb-4"></div>
                   <p className="font-black text-neon animate-pulse">Gemini is cooking up your visuals...</p>
                </div>
              )}
              <div className="absolute bottom-6 left-6 right-6">
                 <button 
                  type="button" 
                  onClick={handleGenerateImage}
                  disabled={isGenerating}
                  className="w-full bg-white text-earth py-3 rounded-2xl font-black flex items-center justify-center gap-2 shadow-xl hover:bg-neon hover:text-earth transition-all group border-b-4 border-stone-200"
                 >
                   <Sparkles size={18} className="text-neon group-hover:text-earth" />
                   AI Image Generation
                 </button>
              </div>
            </div>

            {/* Form Area */}
            <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <h2 className="text-3xl font-black mb-8 text-earth">{editingItem ? 'Edit Dish' : 'New Dish'}</h2>
              <form onSubmit={handleAddMenu} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest">Dish Name</label>
                  <input required type="text" placeholder="e.g. Suya Tacos" className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-neon" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest">Price ($)</label>
                    <input required type="number" step="0.01" className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-neon" value={newItem.price || ''} onChange={e => setNewItem({...newItem, price: parseFloat(e.target.value)})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest">Category</label>
                    <select className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-neon appearance-none" value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value as Category})}>
                      <option value="Fusion Specials">Fusion Specials</option>
                      <option value="Starters">Starters</option>
                      <option value="Main Courses">Main Courses</option>
                      <option value="Desserts">Desserts</option>
                      <option value="Drinks">Drinks</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest">Description</label>
                  <textarea placeholder="Tell us about the flavors..." rows={3} className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-neon resize-none" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest">Manual Image URL</label>
                  <input type="url" placeholder="Paste Unsplash link or leave for AI" className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-neon" value={newItem.image} onChange={e => setNewItem({...newItem, image: e.target.value})} />
                </div>

                <div className="flex items-center space-x-3 bg-stone-50 p-3 rounded-2xl border border-stone-100">
                  <input type="checkbox" id="rec" checked={newItem.isRecommended} onChange={e => setNewItem({...newItem, isRecommended: e.target.checked})} className="w-5 h-5 rounded border-stone-300 text-neon focus:ring-neon" />
                  <label htmlFor="rec" className="text-xs font-black text-stone-600 uppercase tracking-tighter">Chef's Selection</label>
                </div>

                <div className="flex space-x-3 pt-6">
                  <button type="submit" className="flex-grow bg-earth text-neon py-4 rounded-2xl font-black shadow-xl hover:scale-[1.02] transition-all">Save Changes</button>
                  <button type="button" onClick={() => setShowAddMenu(false)} className="px-6 py-4 bg-stone-100 rounded-2xl font-black text-stone-400 hover:bg-stone-200 transition-all">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
