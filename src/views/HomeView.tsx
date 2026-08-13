import React from 'react';
import { Product, ViewMode } from '../types';

interface HomeViewProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  onSelectProduct,
  onNavigate,
  wishlist,
  onToggleWishlist
}) => {
  const [activeCategory, setActiveCategory] = React.useState<string>('All');

  const filteredProducts = activeCategory === 'All' 
    ? products.slice(0, 8)
    : products.filter(p => p.category === activeCategory || (activeCategory === 'High-End Timepieces' && p.category === 'timepieces') || (activeCategory === 'Diamond Jewelry' && p.category === 'jewelry') || (activeCategory === 'Rings' && p.category === 'rings'));

  return (
    <div className="min-h-screen pb-24 md:pb-12">
      {/* Hero Banner */}
      <section className="relative w-full h-[500px] md:h-[618px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDoFIAKLENgfvpXK8nsg2Fk_rztIhSmxLrV3DFrPspU30F-ZB4z5Bz3Dia_JIfduIV3uLEfu-tSH0OhyjBEjVrYwH584WkE03ooXNl9Iy72nnD9QOAdjgXTzxhjvbgIlH0RaiG3r_nWGTaJonHX61sepNDYzz6TU2os5BTQlGT9Y3B6yF6BV5RbyB2pQyz8cQOtkfRmQRwMCySCS3CPZceegGEzKFrT8cJQj0-_2VVoLLTQqNYq0DM1')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121414] via-black/50 to-black/30" />
        
        <div className="relative z-10 text-center px-5 max-w-2xl mx-auto">
          <span className="font-label-caps text-xs uppercase tracking-[0.2em] text-[#f2ca50] mb-3 block">
            Exclusive Launch
          </span>
          <h2 className="font-headline text-4xl md:text-6xl text-[#f2ca50] mb-4 drop-shadow-lg tracking-tight">
            The Obsidian Collection
          </h2>
          <p className="font-sans text-base md:text-lg text-[#e2e2e2] mb-8 font-light max-w-md mx-auto leading-relaxed">
            Masterpieces of digital craftsmanship and surgical horological precision.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => onNavigate('collections')}
              className="bg-[#d4af37] text-black font-label-caps text-xs font-bold px-8 py-3.5 rounded hover:bg-[#e9c349] transition-all shadow-[0_4px_20px_rgba(212,175,55,0.3)] tracking-widest uppercase"
            >
              Explore Collection
            </button>
            <button 
              onClick={() => onNavigate('customizer')}
              className="border border-[#f2ca50] text-[#f2ca50] font-label-caps text-xs px-6 py-3.5 rounded hover:bg-[#f2ca50]/10 transition-all tracking-widest uppercase flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">360</span>
              Try 360 Customizer
            </button>
            <button 
              onClick={() => onNavigate('admin')}
              className="bg-[#1e2020] border border-[#f2ca50] text-[#f2ca50] font-label-caps text-xs font-bold px-6 py-3.5 rounded hover:bg-[#f2ca50] hover:text-black transition-all tracking-widest uppercase flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
              Atelier Admin Studio
            </button>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="w-full overflow-x-auto no-scrollbar py-6 border-b border-[#333535]/60 bg-[#121414]">
        <div className="flex px-5 md:px-10 gap-4 whitespace-nowrap min-w-max max-w-7xl mx-auto">
          {[
            { id: 'All', label: 'All' },
            { id: 'High-End Timepieces', label: 'High-End Timepieces' },
            { id: 'Diamond Jewelry', label: 'Diamond Jewelry' },
            { id: 'Rings', label: 'Rings' },
            { id: 'accessories', label: 'Cufflinks & Accessories' },
            { id: 'leather', label: 'Leather Goods' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded font-label-caps text-xs uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? 'border border-[#d4af37] bg-[#d4af37] text-black font-bold shadow-md'
                  : 'border border-[#282a2b] text-[#e2e2e2] hover:border-[#d4af37]/60 hover:text-[#f2ca50]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="font-headline text-2xl md:text-3xl text-[#e2e2e2]">Curated For You</h3>
            <p className="text-xs text-[#d0c5af] mt-1 font-sans">Individual statement pieces created in limited quantities.</p>
          </div>
          <button 
            onClick={() => onNavigate('collections')}
            className="text-[#f2ca50] flex items-center gap-1 hover:opacity-80 transition-opacity font-label-caps text-xs uppercase tracking-wider"
          >
            <span>Filters</span>
            <span className="material-symbols-outlined text-sm">tune</span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map((product) => {
            const isWished = wishlist.includes(product.id);
            return (
              <div 
                key={product.id}
                className="bg-[#0D0D0D] border border-[#282a2b] hover:border-[#f2ca50]/50 transition-all rounded-lg overflow-hidden group flex flex-col relative"
              >
                <div 
                  onClick={() => onSelectProduct(product)}
                  className="relative w-full aspect-square overflow-hidden cursor-pointer bg-[#0c0f0f]"
                >
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-[#121414]/90 text-[#f2ca50] border border-[#f2ca50]/40 px-3 py-1.5 rounded text-[11px] font-label-caps uppercase tracking-wider">
                      Quick View
                    </span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product.id);
                  }}
                  className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-colors z-10 ${
                    isWished 
                      ? 'text-[#f2ca50] bg-[#121414]/80' 
                      : 'text-[#e2e2e2] hover:text-[#f2ca50] bg-black/40'
                  }`}
                  aria-label="Wishlist"
                >
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: isWished ? "'FILL' 1" : "'FILL' 0" }}>
                    favorite
                  </span>
                </button>

                <div className="p-4 flex flex-col flex-grow">
                  <span className="text-[10px] font-label-caps uppercase tracking-widest text-[#d0c5af] mb-1">
                    {product.brand}
                  </span>
                  <h4 
                    onClick={() => onSelectProduct(product)}
                    className="font-sans text-sm text-[#e2e2e2] font-medium mb-2 line-clamp-1 cursor-pointer hover:text-[#f2ca50] transition-colors"
                  >
                    {product.name}
                  </h4>
                  <div className="flex justify-between items-center mt-auto pt-2 border-t border-[#1A1A1A]">
                    <p className="font-price text-base text-[#f2ca50] font-semibold">
                      ${product.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1 text-[#f2ca50]">
                      <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="text-[11px] font-label-caps text-[#e2e2e2]">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <button 
            onClick={() => onNavigate('collections')}
            className="border border-[#d4af37] bg-transparent text-[#e2e2e2] hover:bg-[#d4af37]/10 font-label-caps text-xs uppercase tracking-widest px-8 py-3.5 rounded transition-all"
          >
            View All Collections
          </button>
        </div>
      </section>
    </div>
  );
};
