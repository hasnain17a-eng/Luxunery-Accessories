import React from 'react';
import { ViewMode } from '../types';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0D0D0D] border-t border-[#1A1A1A] pt-12 pb-16 text-[#d0c5af]">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="space-y-4">
          <h2 className="font-headline text-xl text-[#f2ca50] tracking-wider">LUXUNERY</h2>
          <p className="text-xs text-[#99907c] leading-relaxed">
            Timeless luxury timepieces, handcrafted gold jewelry, and bespoke accessories crafted with surgical precision.
          </p>
          <div className="flex gap-3 text-[#f2ca50]">
            <span className="material-symbols-outlined cursor-pointer hover:opacity-80">diamond</span>
            <span className="material-symbols-outlined cursor-pointer hover:opacity-80">verified</span>
            <span className="material-symbols-outlined cursor-pointer hover:opacity-80">lock</span>
          </div>
        </div>

        <div>
          <h3 className="font-label-caps text-xs uppercase tracking-widest text-[#f2ca50] mb-4">Explore</h3>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => onNavigate('collections')} className="hover:text-[#f2ca50] transition-colors">Classic Collection</button></li>
            <li><button onClick={() => onNavigate('customizer')} className="hover:text-[#f2ca50] transition-colors">360 Try-On Configurator</button></li>
            <li><button onClick={() => onNavigate('bespoke')} className="hover:text-[#f2ca50] transition-colors">Bespoke Custom Quotes</button></li>
            <li><button onClick={() => onNavigate('lounge')} className="hover:text-[#f2ca50] transition-colors">Community Hub & Reviews</button></li>
          </ul>
        </div>

        <div>
          <h3 className="font-label-caps text-xs uppercase tracking-widest text-[#f2ca50] mb-4">Client Care</h3>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => onNavigate('concierge')} className="hover:text-[#f2ca50] transition-colors">VIP Concierge Live Chat</button></li>
            <li><button onClick={() => onNavigate('bespoke')} className="hover:text-[#f2ca50] transition-colors">Schedule Virtual Viewing</button></li>
            <li><a href="#shipping" onClick={(e) => { e.preventDefault(); alert("White Glove Concierge delivery included worldwide."); }} className="hover:text-[#f2ca50] transition-colors">Worldwide Insured Delivery</a></li>
            <li><a href="#warranty" onClick={(e) => { e.preventDefault(); alert("All pieces include lifetime craftsmanship certification."); }} className="hover:text-[#f2ca50] transition-colors">Lifetime Warranty & Care</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-label-caps text-xs uppercase tracking-widest text-[#f2ca50] mb-4">Boutique Newsletter</h3>
          <p className="text-xs text-[#99907c] mb-3">Receive private invitations to limited horology drops and unboxings.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-[#121414] border border-[#333535] text-xs text-[#e2e2e2] px-3 py-2 rounded-l focus:outline-none focus:border-[#f2ca50] w-full"
            />
            <button 
              onClick={() => alert("Thank you for subscribing to Luxunery Private Invitations.")}
              className="bg-[#d4af37] text-black font-label-caps text-xs px-3 py-2 rounded-r uppercase font-bold hover:bg-[#e9c349]"
            >
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 border-t border-[#1A1A1A] pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-[#99907c] font-label-caps">
        <p>© 2026 Luxunery Accessories. Obsidian & Gold Collection. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-[#f2ca50]">Privacy Policy</a>
          <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-[#f2ca50]">Terms of Sale</a>
          <a href="#authenticity" onClick={(e) => e.preventDefault()} className="hover:text-[#f2ca50]">Authenticity Guarantee</a>
        </div>
      </div>
    </footer>
  );
};
