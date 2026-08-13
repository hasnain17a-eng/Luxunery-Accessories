import React from 'react';
import { ViewMode } from '../types';

interface HeaderProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenMobileMenu
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#121414]/90 backdrop-blur-md border-b border-[#333535]/60 w-full transition-colors duration-300">
      <div className="flex justify-between items-center w-full px-5 md:px-10 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <button 
            onClick={onOpenMobileMenu}
            className="text-[#f2ca50] hover:opacity-80 transition-opacity p-2 -ml-2 rounded-full focus:outline-none"
            aria-label="Open menu"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
          
          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 ml-4">
            <button
              onClick={() => onNavigate('home')}
              className={`font-label-caps text-[12px] uppercase tracking-widest transition-colors ${
                currentView === 'home' ? 'text-[#f2ca50] font-semibold' : 'text-[#d0c5af] hover:text-[#f2ca50]'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('collections')}
              className={`font-label-caps text-[12px] uppercase tracking-widest transition-colors ${
                currentView === 'collections' ? 'text-[#f2ca50] font-semibold' : 'text-[#d0c5af] hover:text-[#f2ca50]'
              }`}
            >
              Collections
            </button>
            <button
              onClick={() => onNavigate('customizer')}
              className={`font-label-caps text-[12px] uppercase tracking-widest transition-colors ${
                currentView === 'customizer' ? 'text-[#f2ca50] font-semibold' : 'text-[#d0c5af] hover:text-[#f2ca50]'
              }`}
            >
              360 Try-On
            </button>
            <button
              onClick={() => onNavigate('bespoke')}
              className={`font-label-caps text-[12px] uppercase tracking-widest transition-colors ${
                currentView === 'bespoke' ? 'text-[#f2ca50] font-semibold' : 'text-[#d0c5af] hover:text-[#f2ca50]'
              }`}
            >
              Bespoke
            </button>
            <button
              onClick={() => onNavigate('lounge')}
              className={`font-label-caps text-[12px] uppercase tracking-widest transition-colors ${
                currentView === 'lounge' ? 'text-[#f2ca50] font-semibold' : 'text-[#d0c5af] hover:text-[#f2ca50]'
              }`}
            >
              Lounge
            </button>
            <button
              onClick={() => onNavigate('admin')}
              className={`font-label-caps text-[12px] uppercase tracking-widest transition-colors flex items-center gap-1 px-2.5 py-1 rounded bg-[#f2ca50]/10 border border-[#f2ca50]/40 ${
                currentView === 'admin' ? 'text-[#f2ca50] font-bold bg-[#f2ca50]/20' : 'text-[#f2ca50] hover:bg-[#f2ca50]/30'
              }`}
            >
              <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
              <span>Admin Studio</span>
            </button>
          </nav>
        </div>

        {/* Brand Logo */}
        <button 
          onClick={() => onNavigate('home')}
          className="text-center group focus:outline-none"
        >
          <h1 className="font-headline text-xl md:text-2xl text-[#f2ca50] tracking-wider transition-opacity group-hover:opacity-90">
            Luxunery Accessories
          </h1>
        </button>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 md:gap-3">
          <button 
            onClick={() => onNavigate('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-label-caps uppercase tracking-wider transition-all ${
              currentView === 'admin' 
                ? 'border-[#f2ca50] bg-[#f2ca50] text-black font-bold shadow-lg shadow-[#f2ca50]/20' 
                : 'border-[#f2ca50]/60 text-[#f2ca50] bg-[#f2ca50]/10 hover:bg-[#f2ca50]/20'
            }`}
            title="Admin Studio Portal - Upload Accessories & Manage Collections"
          >
            <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
            <span>Admin</span>
          </button>

          <button 
            onClick={() => onNavigate('concierge')}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-label-caps uppercase tracking-wider transition-all ${
              currentView === 'concierge' 
                ? 'border-[#f2ca50] bg-[#f2ca50]/10 text-[#f2ca50]' 
                : 'border-[#333535] text-[#d0c5af] hover:border-[#f2ca50]/50 hover:text-[#f2ca50]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#f2ca50] animate-pulse"></span>
            <span>VIP Concierge</span>
          </button>

          <button 
            onClick={() => onNavigate('wishlist')}
            className="text-[#d0c5af] hover:text-[#f2ca50] transition-colors p-2 relative rounded-full"
            aria-label="Wishlist"
          >
            <span className="material-symbols-outlined text-[22px]">favorite</span>
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#d4af37] text-[#000] rounded-full text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => onNavigate('bag')}
            className="text-[#f2ca50] hover:opacity-80 transition-opacity p-2 relative rounded-full"
            aria-label="Shopping bag"
          >
            <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#f2ca50] text-[#000] rounded-full text-[11px] font-bold flex items-center justify-center shadow-md">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
