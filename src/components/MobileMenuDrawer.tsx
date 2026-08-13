import React from 'react';
import { ViewMode } from '../types';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  onClose,
  currentView,
  onNavigate
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <div className="relative w-4/5 max-w-sm bg-[#121414] border-r border-[#333535] h-full p-6 flex flex-col justify-between z-10 shadow-2xl overflow-y-auto">
        <div>
          {/* Header */}
          <div className="flex justify-between items-center mb-8 border-b border-[#333535] pb-4">
            <h2 className="font-headline text-xl text-[#f2ca50] tracking-wider">LUXUNERY</h2>
            <button onClick={onClose} className="text-[#d0c5af] hover:text-[#f2ca50] p-1">
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            {[
              { id: 'home', label: 'Home Boutique', icon: 'home' },
              { id: 'collections', label: 'Classic Collections', icon: 'diamond' },
              { id: 'customizer', label: '360 Interactive Configurator', icon: '360' },
              { id: 'bespoke', label: 'Bespoke Private Atelier', icon: 'draw' },
              { id: 'lounge', label: 'Community Hub & Lounge', icon: 'video_chat' },
              { id: 'bag', label: 'Shopping Bag', icon: 'shopping_bag' },
              { id: 'wishlist', label: 'Saved Wishlist', icon: 'favorite' },
              { id: 'concierge', label: 'VIP Profile & Orders', icon: 'person' },
              { id: 'admin', label: 'Atelier Admin Studio', icon: 'admin_panel_settings' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id as ViewMode);
                  onClose();
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded text-xs font-label-caps uppercase tracking-wider text-left transition-colors ${
                  currentView === item.id
                    ? 'bg-[#f2ca50]/10 text-[#f2ca50] border-l-2 border-[#f2ca50] font-bold'
                    : 'text-[#e2e2e2] hover:bg-[#1e2020] hover:text-[#f2ca50]'
                }`}
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Footer info */}
        <div className="border-t border-[#333535] pt-6 mt-6 text-center space-y-3">
          <p className="text-[11px] text-[#99907c] font-label-caps">
            Complimentary White Glove Delivery Worldwide
          </p>
          <div className="flex justify-center gap-4 text-[#f2ca50]">
            <span className="material-symbols-outlined text-lg">verified</span>
            <span className="material-symbols-outlined text-lg">shield</span>
            <span className="material-symbols-outlined text-lg">lock</span>
          </div>
        </div>
      </div>
    </div>
  );
};
