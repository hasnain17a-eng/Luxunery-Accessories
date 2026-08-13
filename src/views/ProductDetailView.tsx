import React, { useState } from 'react';
import { Product } from '../types';

interface ProductDetailViewProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onNavigateToBespoke: (tab: 'quote' | 'viewing') => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onAddToCart,
  onNavigateToBespoke,
  wishlist,
  onToggleWishlist
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [openSpecs, setOpenSpecs] = useState<boolean>(true);
  const [openShipping, setOpenShipping] = useState<boolean>(false);

  const images = [
    product.image,
    product.secondaryImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfg7TmGKtOVNXI73Ug_XGfbEB67RbzLfjD_S1YwmMFDorshlx7hWpOBkHr1_DOIeTq5NKCjBU3FWHbb3u2WO7uJmyNyrG6bbDfQp9sUqo13DYrQ0pR13bi5p5j7Y9AKUxh57DWJTsvJoL6o6e7jbgOiJRzKvFpJv60yqXCydyOjaiAoIXXqIY7zCP9b9elp51QBbFC4uFikEL-yZmxUTfu-BmUx8x4AGPkpVx5QZlX6C4AWojeBLxH'
  ];

  const isWished = wishlist.includes(product.id);

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-10 py-8 pb-32">
      {/* Hero Image Gallery */}
      <section className="relative w-full h-[400px] md:h-[580px] bg-[#0c0f0f] rounded-xl overflow-hidden border border-[#282a2b] mb-8">
        <img 
          src={images[activeImageIndex]} 
          alt={product.name}
          className="w-full h-full object-cover transition-opacity duration-500"
        />

        {/* Floating 360 / Interactive Badge */}
        <div className="absolute bottom-6 left-6 z-10">
          <div className="bg-[#1e2020]/80 backdrop-blur-xl border border-[#f2ca50]/30 rounded-full px-4 py-2 flex items-center gap-2 text-xs font-label-caps text-[#e2e2e2] cursor-pointer hover:bg-[#1e2020] transition-colors">
            <span className="material-symbols-outlined text-[#f2ca50] text-sm">360</span>
            <span className="uppercase tracking-widest">Interactive 3D View</span>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        <div className="absolute bottom-6 right-6 z-10 flex gap-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`w-12 h-12 rounded-lg border-2 overflow-hidden bg-black/60 transition-all ${
                activeImageIndex === idx ? 'border-[#f2ca50] scale-105' : 'border-[#333535] opacity-60'
              }`}
            >
              <img src={img} alt="Thumb" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* Product Information */}
      <section className="flex flex-col gap-6 mb-8">
        <div className="flex justify-between items-start">
          <div>
            <span className="font-label-caps text-xs text-[#f2ca50] uppercase tracking-widest block mb-1">
              {product.brand}
            </span>
            <h1 className="font-headline text-3xl md:text-5xl text-[#e2e2e2]">
              {product.name}
            </h1>
          </div>
          <button 
            onClick={() => onToggleWishlist(product.id)}
            className={`p-3 rounded-full border transition-colors ${
              isWished 
                ? 'border-[#f2ca50] text-[#f2ca50] bg-[#f2ca50]/10' 
                : 'border-[#333535] text-[#d0c5af] hover:text-[#f2ca50]'
            }`}
            aria-label="Wishlist"
          >
            <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: isWished ? "'FILL' 1" : "'FILL' 0" }}>
              favorite
            </span>
          </button>
        </div>

        {/* Price & Ref */}
        <div className="flex flex-wrap items-center gap-4 border-b border-[#333535] pb-6">
          <span className="font-price text-2xl md:text-3xl text-[#f2ca50] font-bold">
            ${product.price.toLocaleString()}
          </span>
          <span className="w-1.5 h-1.5 bg-[#d0c5af]/50 rounded-full" />
          <span className="font-label-caps text-xs text-[#d0c5af] uppercase tracking-widest">
            REF: {product.refCode || 'LX-092-G'}
          </span>
          <span className="w-1.5 h-1.5 bg-[#d0c5af]/50 rounded-full" />
          <div className={`flex items-center gap-1 ${product.inStock ? 'text-emerald-400' : 'text-red-400'}`}>
            <span className="material-symbols-outlined text-base">{product.inStock ? 'check_circle' : 'error'}</span>
            <span className="font-label-caps text-xs uppercase tracking-wider">{product.inStock ? 'IN STOCK' : 'OUT OF STOCK'}</span>
          </div>
        </div>

        <p className="font-sans text-sm md:text-base text-[#d0c5af] leading-relaxed">
          {product.description}
        </p>
      </section>

      {/* Action CTA Buttons */}
      <section className="flex flex-col gap-3.5 mb-10">
        <button 
          onClick={() => product.inStock && onAddToCart(product)}
          disabled={!product.inStock}
          className={`w-full py-4 rounded font-label-caps text-xs font-bold uppercase tracking-widest transition-colors flex justify-center items-center gap-2 ${
            product.inStock
              ? 'bg-[#d4af37] text-black hover:bg-[#e9c349] shadow-[0_4px_20px_rgba(212,175,55,0.25)]'
              : 'bg-[#282a2b] text-[#99907c] cursor-not-allowed border border-[#333535]'
          }`}
        >
          <span className="material-symbols-outlined">shopping_bag</span>
          <span>{product.inStock ? 'Add to Bag' : 'Temporarily Out of Stock'}</span>
        </button>

        <button 
          onClick={() => onNavigateToBespoke('quote')}
          className="w-full bg-[#1e2020] border border-[#333535] text-[#e2e2e2] py-4 rounded font-label-caps text-xs font-semibold uppercase tracking-widest hover:border-[#f2ca50]/50 hover:text-[#f2ca50] transition-colors flex justify-center items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">mail</span>
          <span>Request a Custom Quote</span>
        </button>

        <button 
          onClick={() => onNavigateToBespoke('viewing')}
          className="w-full bg-transparent border border-[#f2ca50] text-[#f2ca50] py-4 rounded font-label-caps text-xs font-semibold uppercase tracking-widest hover:bg-[#f2ca50]/10 transition-colors flex justify-center items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">videocam</span>
          <span>Schedule Virtual Viewing</span>
        </button>
      </section>

      {/* Accordions */}
      <section className="space-y-4 mb-12">
        <div className="border border-[#333535] rounded-lg overflow-hidden bg-[#1a1c1c]">
          <button 
            onClick={() => setOpenSpecs(!openSpecs)}
            className="w-full flex justify-between items-center p-4 text-left hover:bg-[#282a2b] transition-colors"
          >
            <span className="font-sans text-sm font-semibold text-[#e2e2e2]">Technical Specifications</span>
            <span className="material-symbols-outlined text-[#d0c5af]">
              {openSpecs ? 'expand_less' : 'expand_more'}
            </span>
          </button>
          
          {openSpecs && (
            <div className="p-4 pt-0 text-xs text-[#d0c5af]">
              <div className="grid grid-cols-1 divide-y divide-[#333535] border border-[#333535] rounded bg-[#121414]">
                <div className="flex justify-between py-3 px-4">
                  <span className="font-label-caps uppercase text-[#99907c]">Movement</span>
                  <span className="font-medium text-[#e2e2e2]">{product.specs?.movement || 'Automatic Caliber V-9'}</span>
                </div>
                <div className="flex justify-between py-3 px-4">
                  <span className="font-label-caps uppercase text-[#99907c]">Diameter</span>
                  <span className="font-medium text-[#e2e2e2]">{product.specs?.diameter || '42mm'}</span>
                </div>
                <div className="flex justify-between py-3 px-4">
                  <span className="font-label-caps uppercase text-[#99907c]">Material</span>
                  <span className="font-medium text-[#e2e2e2]">{product.specs?.material || 'Titanium & 18k Gold'}</span>
                </div>
                {product.specs?.powerReserve && (
                  <div className="flex justify-between py-3 px-4">
                    <span className="font-label-caps uppercase text-[#99907c]">Power Reserve</span>
                    <span className="font-medium text-[#e2e2e2]">{product.specs.powerReserve}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="border border-[#333535] rounded-lg overflow-hidden bg-[#1a1c1c]">
          <button 
            onClick={() => setOpenShipping(!openShipping)}
            className="w-full flex justify-between items-center p-4 text-left hover:bg-[#282a2b] transition-colors"
          >
            <span className="font-sans text-sm font-semibold text-[#e2e2e2]">Shipping & Returns</span>
            <span className="material-symbols-outlined text-[#d0c5af]">
              {openShipping ? 'expand_less' : 'expand_more'}
            </span>
          </button>

          {openShipping && (
            <div className="p-4 text-xs text-[#d0c5af] leading-relaxed border-t border-[#333535] space-y-2">
              <p>• <b>Complimentary White Glove Concierge Delivery</b> included worldwide via armored courier.</p>
              <p>• Signature strictly required upon handoff with optional custom wrist sizing.</p>
              <p>• 30-day trial period with full insured return vault pickup.</p>
            </div>
          )}
        </div>
      </section>

      {/* Client Impressions Reviews */}
      <section className="border-t border-[#333535] pt-8">
        <h3 className="font-headline text-2xl text-[#e2e2e2] mb-2">Client Impressions</h3>
        <div className="flex items-center gap-2 mb-6">
          <div className="flex text-[#f2ca50]">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
          <span className="font-label-caps text-xs text-[#d0c5af]">4.9 / 5 (12 Verified Collector Reviews)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#282a2b] border border-[#333535] p-5 rounded-lg">
            <div className="flex text-[#f2ca50] mb-3">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              ))}
            </div>
            <p className="text-xs text-[#e2e2e2] italic mb-3">
              "An absolute masterpiece. The weight and finish exceed any expectations. The brushed gold against the dark titanium is striking."
            </p>
            <span className="font-label-caps text-[11px] text-[#f2ca50] font-semibold uppercase block">Alexander M.</span>
            <span className="text-[9px] text-[#99907c] uppercase tracking-widest">Verified Collector</span>
          </div>

          <div className="bg-[#282a2b] border border-[#333535] p-5 rounded-lg">
            <div className="flex text-[#f2ca50] mb-3">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              ))}
            </div>
            <p className="text-xs text-[#e2e2e2] italic mb-3">
              "The virtual viewing experience was flawless. The piece looks exactly as presented. A bold statement for everyday wear."
            </p>
            <span className="font-label-caps text-[11px] text-[#f2ca50] font-semibold uppercase block">Jonathan P.</span>
            <span className="text-[9px] text-[#99907c] uppercase tracking-widest">Verified Collector</span>
          </div>
        </div>
      </section>
    </div>
  );
};
