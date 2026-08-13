import React from 'react';
import { Product, ViewMode } from '../types';

interface WishlistViewProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigate
}) => {
  const wishedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 pt-6 pb-36 min-h-screen">
      <div className="flex justify-between items-center pb-6 border-b border-[#333535] mb-8">
        <div>
          <span className="font-label-caps text-xs text-[#f2ca50] uppercase tracking-widest block">
            Saved Pieces
          </span>
          <h1 className="font-headline text-2xl md:text-3xl text-[#e2e2e2]">Wishlist</h1>
        </div>
        <span className="font-label-caps text-xs text-[#d0c5af]">
          {wishedProducts.length} Saved
        </span>
      </div>

      {wishedProducts.length === 0 ? (
        <div className="text-center py-20 bg-[#0D0D0D] border border-[#1A1A1A] rounded-xl p-8">
          <span className="material-symbols-outlined text-5xl text-[#d0c5af] mb-4">
            favorite_border
          </span>
          <h2 className="font-headline text-2xl text-[#e2e2e2] mb-2">Your Wishlist is Empty</h2>
          <p className="text-xs text-[#d0c5af] mb-6">Explore our curated collections and save your favorite timepieces.</p>
          <button 
            onClick={() => onNavigate('collections')}
            className="bg-[#d4af37] text-black font-label-caps text-xs px-8 py-3.5 rounded uppercase font-bold tracking-widest"
          >
            Explore Collections
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wishedProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-[#0D0D0D] border border-[#282a2b] rounded-xl p-4 flex gap-4 relative group"
            >
              <div 
                onClick={() => onSelectProduct(product)}
                className="w-28 h-28 rounded-lg overflow-hidden bg-[#0c0f0f] shrink-0 cursor-pointer"
              >
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>

              <div className="flex flex-col justify-between flex-grow">
                <div>
                  <span className="text-[10px] font-label-caps text-[#d0c5af] uppercase block mb-1">
                    {product.brand}
                  </span>
                  <h3 
                    onClick={() => onSelectProduct(product)}
                    className="font-headline text-base text-[#e2e2e2] hover:text-[#f2ca50] cursor-pointer line-clamp-1"
                  >
                    {product.name}
                  </h3>
                  <span className="font-price text-sm text-[#f2ca50] font-semibold mt-1 block">
                    ${product.price.toLocaleString()}
                  </span>
                </div>

                <div className="flex gap-2 mt-3">
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="flex-1 bg-[#d4af37] text-black font-label-caps text-[11px] py-2 rounded font-bold uppercase hover:bg-[#e9c349]"
                  >
                    Add to Bag
                  </button>
                  <button 
                    onClick={() => onToggleWishlist(product.id)}
                    className="p-2 border border-[#333535] text-[#ffb4ab] hover:border-[#ffb4ab] rounded"
                    title="Remove"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
