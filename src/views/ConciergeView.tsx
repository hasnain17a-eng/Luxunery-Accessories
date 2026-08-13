import React, { useState } from 'react';
import { OrderDetails, Product } from '../types';
import { OrderHistoryView } from './OrderHistoryView';

interface ConciergeViewProps {
  onNavigateToBespoke: () => void;
  orders: OrderDetails[];
  onSelectProduct?: (product: Product) => void;
  onNavigateToBag?: () => void;
  onNavigateToAdmin?: () => void;
}

export const ConciergeView: React.FC<ConciergeViewProps> = ({
  onNavigateToBespoke,
  orders,
  onSelectProduct,
  onNavigateToBag,
  onNavigateToAdmin
}) => {
  const [profileTab, setProfileTab] = useState<'orders' | 'concierge'>('orders');

  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'agent' | 'user'; text: string; time: string }>>([
    {
      sender: 'agent',
      text: "Greetings Julian. I am Genevieve, your dedicated Luxunery Concierge. How may I assist you with your collection today?",
      time: "Just now"
    }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = { sender: 'user' as const, text: inputText, time: "Just now" };
    setChatMessages(prev => [...prev, userMsg]);
    setInputText('');

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'agent',
          text: "Thank you for your message, Julian. I have logged your request with our Master Horologist and will update your private vault status shortly.",
          time: "Just now"
        }
      ]);
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-10 pt-6 pb-36 min-h-screen">
      {/* VIP Profile Card */}
      <section className="glass-panel p-6 md:p-8 rounded-2xl border border-[#d4af37]/30 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#d4af37] to-[#8a7224] p-0.5 shadow-xl shrink-0">
            <div className="w-full h-full rounded-full bg-[#0D0D0D] flex items-center justify-center font-headline text-2xl text-[#f2ca50]">
              JV
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-[#d4af37] text-black text-[9px] font-label-caps uppercase font-bold px-2 py-0.5 rounded">
                BLACK CARD VIP
              </span>
              <span className="text-[10px] font-label-caps text-[#d0c5af]">ID: #LX-VIP-00921</span>
            </div>
            <h1 className="font-headline text-2xl md:text-3xl text-[#e2e2e2]">Julian Vane</h1>
            <p className="text-xs text-[#d0c5af]">Private Collector • Member since 2022</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {onNavigateToAdmin && (
            <button 
              onClick={onNavigateToAdmin}
              className="flex-1 md:flex-initial bg-[#1e2020] border border-[#d4af37]/50 text-[#f2ca50] hover:bg-[#d4af37]/10 font-label-caps text-xs font-bold px-4 py-3 rounded uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">admin_panel_settings</span>
              <span>Admin Studio</span>
            </button>
          )}

          <button 
            onClick={onNavigateToBespoke}
            className="flex-1 md:flex-initial bg-[#d4af37] text-black font-label-caps text-xs font-bold px-5 py-3 rounded uppercase tracking-wider hover:bg-[#e9c349] transition-all"
          >
            Private Appointment
          </button>
        </div>
      </section>

      {/* Quick Action Tiles */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: 'history', label: 'Order History', desc: `${orders.length} Past Purchases`, action: () => setProfileTab('orders') },
          { icon: 'support_agent', label: 'VIP Concierge', desc: 'Genevieve Available', action: () => setProfileTab('concierge') },
          { icon: 'verified_user', label: 'Certificates', desc: 'Digital Authenticity', action: () => setProfileTab('orders') },
          { icon: 'admin_panel_settings', label: 'Atelier Admin', desc: 'Upload & Collections', action: () => onNavigateToAdmin?.() }
        ].map((tile, i) => (
          <div 
            key={i} 
            onClick={tile.action}
            className="bg-[#0c0f0f] border border-[#282a2b] hover:border-[#f2ca50]/50 p-4 rounded-xl cursor-pointer transition-all flex flex-col items-center text-center group"
          >
            <span className="material-symbols-outlined text-2xl text-[#f2ca50] mb-2 group-hover:scale-110 transition-transform">
              {tile.icon}
            </span>
            <span className="font-label-caps text-xs text-[#e2e2e2] font-semibold uppercase mb-0.5">
              {tile.label}
            </span>
            <span className="text-[10px] text-[#99907c]">{tile.desc}</span>
          </div>
        ))}
      </section>

      {/* Profile Section Tabs */}
      <div className="flex items-center gap-2 border-b border-[#333535] pb-4 mb-8">
        <button
          onClick={() => setProfileTab('orders')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-label-caps uppercase tracking-wider transition-all ${
            profileTab === 'orders'
              ? 'bg-[#d4af37] text-black font-bold shadow-md'
              : 'bg-[#0c0f0f] text-[#d0c5af] border border-[#282a2b] hover:text-[#f2ca50]'
          }`}
        >
          <span className="material-symbols-outlined text-base">history</span>
          <span>Order History & Vault ({orders.length})</span>
        </button>

        <button
          onClick={() => setProfileTab('concierge')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-label-caps uppercase tracking-wider transition-all ${
            profileTab === 'concierge'
              ? 'bg-[#d4af37] text-black font-bold shadow-md'
              : 'bg-[#0c0f0f] text-[#d0c5af] border border-[#282a2b] hover:text-[#f2ca50]'
          }`}
        >
          <span className="material-symbols-outlined text-base">chat</span>
          <span>Boutique Concierge Line</span>
        </button>
      </div>

      {/* TAB CONTENT */}
      {profileTab === 'orders' ? (
        <OrderHistoryView 
          orders={orders}
          onSelectProduct={onSelectProduct}
          onNavigateToBag={onNavigateToBag}
        />
      ) : (
        /* Live Chat Window */
        <section className="bg-[#0D0D0D] border border-[#333535] rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[480px]">
          {/* Chat Header */}
          <div className="bg-[#121414] border-b border-[#333535] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#282a2b] border border-[#f2ca50]/40 flex items-center justify-center text-[#f2ca50] font-headline">
                  G
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#4caf50] rounded-full border-2 border-[#121414]" />
              </div>
              <div>
                <h3 className="font-sans text-sm text-[#e2e2e2] font-semibold">Genevieve • Boutique Concierge</h3>
                <p className="text-[10px] font-label-caps text-[#f2ca50]">ONLINE & AVAILABLE</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[#d0c5af]">more_vert</span>
          </div>

          {/* Chat Body */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#080909]">
            {chatMessages.map((msg, i) => (
              <div 
                key={i}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs font-sans leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-[#d4af37] text-black rounded-tr-none font-medium' 
                    : 'bg-[#1a1c1c] text-[#e2e2e2] border border-[#333535] rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[9px] text-[#99907c] mt-1 font-label-caps">
                  {msg.time}
                </span>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className="p-3 bg-[#121414] border-t border-[#333535] flex items-center gap-2">
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message to Genevieve..."
              className="flex-1 bg-[#0c0f0f] border border-[#333535] rounded-full px-4 py-2.5 text-xs text-[#e2e2e2] focus:outline-none focus:border-[#f2ca50]"
            />
            <button 
              type="submit"
              className="w-10 h-10 rounded-full bg-[#d4af37] text-black flex items-center justify-center hover:bg-[#e9c349] transition-colors"
            >
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
