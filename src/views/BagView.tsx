import React, { useState } from 'react';
import { CartItem, ViewMode } from '../types';

interface BagViewProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onNavigate: (view: ViewMode) => void;
}

export const BagView: React.FC<BagViewProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate
}) => {
  const [complimentaryPackaging, setComplimentaryPackaging] = useState<boolean>(true);

  const subtotal = items.reduce((acc, item) => acc + item.totalPrice, 0);

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 pt-6 pb-36 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center pb-6 border-b border-[#333535] mb-8">
        <button 
          onClick={() => onNavigate('collections')}
          className="text-[#f2ca50] hover:opacity-80 transition-opacity p-2 -ml-2"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="font-headline text-2xl md:text-3xl text-[#e2e2e2]">Your Bag</h1>
        <div className="w-8" />
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-[#0D0D0D] border border-[#1A1A1A] rounded-xl p-8">
          <span className="material-symbols-outlined text-5xl text-[#d0c5af] mb-4">
            shopping_bag
          </span>
          <h2 className="font-headline text-2xl text-[#e2e2e2] mb-2">Your Bag is Empty</h2>
          <p className="text-xs text-[#d0c5af] mb-6">Explore our curated collections of luxury timepieces and accessories.</p>
          <button 
            onClick={() => onNavigate('collections')}
            className="bg-[#d4af37] text-black font-label-caps text-xs px-8 py-3.5 rounded uppercase font-bold tracking-widest"
          >
            Explore Collections
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {/* Cart Items List */}
          <section className="flex flex-col gap-6">
            {items.map((item) => (
              <article 
                key={item.id}
                className="flex gap-4 md:gap-6 items-center p-3 rounded-xl border-b border-[#282a2b] pb-6 group"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-[#0c0f0f] shrink-0 relative border border-[#1A1A1A]">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex-grow flex flex-col justify-between h-full">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h2 className="font-headline text-base md:text-xl text-[#e2e2e2] mb-1">
                        {item.product.name}
                      </h2>
                      <p className="font-sans text-xs text-[#d0c5af]">
                        {item.config 
                          ? `${item.config.caseMaterial} • ${item.config.dialColor} • ${item.config.strap}` 
                          : item.product.specs?.movement || '18k Gold Finish'}
                      </p>
                    </div>
                    <button 
                      onClick={() => onRemoveItem(item.id)}
                      className="text-[#99907c] hover:text-[#ffb4ab] transition-colors p-1"
                      title="Remove item"
                    >
                      <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="font-price text-lg text-[#f2ca50] font-semibold">
                      ${item.totalPrice.toLocaleString()}
                    </span>

                    <div className="flex items-center gap-3 bg-[#0c0f0f] rounded-full px-3 py-1 border border-[#333535]">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="text-[#d0c5af] hover:text-[#f2ca50] transition-colors p-0.5"
                      >
                        <span className="material-symbols-outlined text-base">remove</span>
                      </button>
                      <span className="font-sans text-xs text-[#e2e2e2] w-4 text-center font-bold">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="text-[#d0c5af] hover:text-[#f2ca50] transition-colors p-0.5"
                      >
                        <span className="material-symbols-outlined text-base">add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Complimentary Packaging Option */}
          <section className="glass-panel rounded-xl p-6 flex items-start justify-between gap-4 border border-[#f2ca50]/20">
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-[#f2ca50] mt-1 text-2xl">
                redeem
              </span>
              <div>
                <h3 className="font-headline text-base text-[#e2e2e2] mb-1">
                  Complimentary Luxury Packaging
                </h3>
                <p className="font-sans text-xs text-[#d0c5af]">
                  Each item arrives in our signature obsidian wood box, tied with a hand-spun gold ribbon.
                </p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input 
                type="checkbox" 
                checked={complimentaryPackaging}
                onChange={() => setComplimentaryPackaging(!complimentaryPackaging)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#333535] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d4af37]" />
            </label>
          </section>

          {/* Order Summary */}
          <section className="bg-[#0c0f0f] border border-[#333535] rounded-xl p-6 flex flex-col gap-4">
            <h3 className="font-headline text-xl text-[#e2e2e2] mb-1">Order Summary</h3>
            <div className="flex justify-between items-center text-xs text-[#d0c5af]">
              <span>Subtotal</span>
              <span className="font-price font-medium text-[#e2e2e2]">${subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-[#d0c5af] pb-4 border-b border-[#333535]">
              <span>White Glove Shipping & Handling</span>
              <span className="text-[#f2ca50] font-label-caps uppercase font-semibold">Complimentary</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="font-headline text-lg text-[#e2e2e2]">Total</span>
              <span className="font-price text-2xl text-[#f2ca50] font-bold">${subtotal.toLocaleString()}</span>
            </div>
          </section>

          {/* Fixed Proceed to Checkout CTA */}
          <div className="fixed bottom-0 left-0 w-full p-5 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/95 to-transparent z-40 flex justify-center">
            <button 
              onClick={() => onNavigate('checkout_shipping')}
              className="w-full max-w-md bg-[#d4af37] text-black font-label-caps text-xs py-4 px-8 rounded flex items-center justify-center gap-2 hover:bg-[#e9c349] transition-all uppercase font-bold tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.25)]"
            >
              <span>Proceed to Checkout</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
