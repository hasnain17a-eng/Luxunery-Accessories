import React from 'react';
import { ViewMode } from '../types';

interface MobileNavProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  wishlistCount: number;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  currentView,
  onNavigate,
  wishlistCount
}) => {
  // Hide bottom nav on checkout or confirmation flow
  if (
    currentView === 'checkout_shipping' || 
    currentView === 'checkout_payment' || 
    currentView === 'confirmation'
  ) {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-2 pt-2.5 pb-safe bg-[#1e2020]/95 backdrop-blur-xl border-t border-[#d4af37]/20 shadow-[0_-4px_20px_rgba(212,175,55,0.1)]">
      <button 
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
          currentView === 'home' ? 'text-[#f2ca50]' : 'text-[#d0c5af] hover:text-[#e9c349]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px] mb-0.5" style={{ fontVariationSettings: currentView === 'home' ? "'FILL' 1" : "'FILL' 0" }}>
          home
        </span>
        <span className="font-label-caps text-[10px] uppercase tracking-wider">Home</span>
      </button>

      <button 
        onClick={() => onNavigate('collections')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
          currentView === 'collections' ? 'text-[#f2ca50]' : 'text-[#d0c5af] hover:text-[#e9c349]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px] mb-0.5" style={{ fontVariationSettings: currentView === 'collections' ? "'FILL' 1" : "'FILL' 0" }}>
          diamond
        </span>
        <span className="font-label-caps text-[10px] uppercase tracking-wider">Collections</span>
      </button>

      <button 
        onClick={() => onNavigate('lounge')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
          currentView === 'lounge' ? 'text-[#f2ca50]' : 'text-[#d0c5af] hover:text-[#e9c349]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px] mb-0.5" style={{ fontVariationSettings: currentView === 'lounge' ? "'FILL' 1" : "'FILL' 0" }}>
          video_chat
        </span>
        <span className="font-label-caps text-[10px] uppercase tracking-wider">Lounge</span>
      </button>

      <button 
        onClick={() => onNavigate('wishlist')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors relative ${
          currentView === 'wishlist' ? 'text-[#f2ca50]' : 'text-[#d0c5af] hover:text-[#e9c349]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px] mb-0.5" style={{ fontVariationSettings: currentView === 'wishlist' ? "'FILL' 1" : "'FILL' 0" }}>
          favorite
        </span>
        <span className="font-label-caps text-[10px] uppercase tracking-wider">Wishlist</span>
        {wishlistCount > 0 && (
          <span className="absolute top-0 right-2 w-3.5 h-3.5 bg-[#d4af37] text-black text-[9px] font-bold rounded-full flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
      </button>

      <button 
        onClick={() => onNavigate('admin')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
          currentView === 'admin' ? 'text-[#f2ca50]' : 'text-[#d0c5af] hover:text-[#e9c349]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px] mb-0.5" style={{ fontVariationSettings: currentView === 'admin' ? "'FILL' 1" : "'FILL' 0" }}>
          admin_panel_settings
        </span>
        <span className="font-label-caps text-[10px] uppercase tracking-wider">Admin</span>
      </button>

      <button 
        onClick={() => onNavigate('concierge')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
          currentView === 'concierge' ? 'text-[#f2ca50]' : 'text-[#d0c5af] hover:text-[#e9c349]'
        }`}
      >
        <span className="material-symbols-outlined text-[22px] mb-0.5" style={{ fontVariationSettings: currentView === 'concierge' ? "'FILL' 1" : "'FILL' 0" }}>
          person
        </span>
        <span className="font-label-caps text-[10px] uppercase tracking-wider">Profile</span>
      </button>
    </nav>
  );
};
