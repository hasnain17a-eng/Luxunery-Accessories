import React, { useState } from 'react';
import { Product, CustomCollection } from '../types';

interface CollectionsViewProps {
  products: Product[];
  collections?: CustomCollection[];
  onSelectProduct: (product: Product) => void;
  onOpenFilter: () => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  initialSelectedCollectionId?: string;
}

export const CollectionsView: React.FC<CollectionsViewProps> = ({
  products,
  collections = [],
  onSelectProduct,
  onOpenFilter,
  wishlist,
  onToggleWishlist,
  initialSelectedCollectionId
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialSelectedCollectionId || 'all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter products based on selected category or custom collection
  const getFilteredProducts = () => {
    let result = products;

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.refCode && p.refCode.toLowerCase().includes(q))
      );
    }

    if (selectedCategory === 'all') return result;

    // Check if selecting a standard category
    const standardCategories = ['timepieces', 'accessories', 'leather', 'jewelry', 'rings'];
    if (standardCategories.includes(selectedCategory)) {
      return result.filter(p => p.category === selectedCategory);
    }

    // Check if selecting a custom collection by collection ID
    const targetCollection = collections.find(c => c.id === selectedCategory);
    if (targetCollection) {
      return result.filter(p => targetCollection.productIds.includes(p.id) || (p.collectionIds && p.collectionIds.includes(targetCollection.id)));
    }

    return result;
  };

  const displayedProducts = getFilteredProducts();
  const currentCollectionObj = collections.find(c => c.id === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 pt-8 pb-32">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6 border-b border-[#333535]/50 pb-6 gap-4">
        <div>
          <span className="font-label-caps text-xs text-[#f2ca50] uppercase tracking-[0.2em] mb-1 block">
            {currentCollectionObj ? 'BESPOKE CURATION' : 'EXCLUSIVE CATALOG'}
          </span>
          <h2 className="font-headline text-3xl md:text-4xl text-[#e2e2e2]">
            {currentCollectionObj ? currentCollectionObj.name : 'Boutique Storefront'}
          </h2>
          <p className="font-sans text-sm text-[#d0c5af] mt-1">
            {currentCollectionObj ? currentCollectionObj.tagline : 'Explore handcrafted timepieces, fine accessories, leather goods, and high jewelry.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#99907c]">search</span>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search catalog..."
              className="w-full bg-[#0c0f0f] border border-[#333535] rounded-full pl-9 pr-4 py-2 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#99907c] hover:text-[#f2ca50]"
              >
                ✕
              </button>
            )}
          </div>

          <button 
            onClick={onOpenFilter}
            className="bg-[#282a2b] hover:bg-[#333535] text-[#f2ca50] border border-[#f2ca50]/30 px-4 py-2 rounded-full flex items-center gap-2 font-label-caps text-xs uppercase transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-sm">tune</span>
            <span>Refine</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs / Custom Collections Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar scroll-smooth">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-full text-xs font-label-caps uppercase tracking-wider whitespace-nowrap transition-all ${
            selectedCategory === 'all'
              ? 'bg-[#d4af37] text-black font-bold shadow-md'
              : 'bg-[#0c0f0f] border border-[#282a2b] text-[#d0c5af] hover:text-[#f2ca50]'
          }`}
        >
          All Items ({products.length})
        </button>

        {/* Standard Categories */}
        {[
          { id: 'accessories', label: 'Accessories' },
          { id: 'leather', label: 'Leather Goods' },
          { id: 'jewelry', label: 'Diamond Jewelry' },
          { id: 'rings', label: 'Rings & Bands' },
          { id: 'timepieces', label: 'Timepieces' }
        ].map(cat => {
          const count = products.filter(p => p.category === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-label-caps uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#d4af37] text-black font-bold shadow-md'
                  : 'bg-[#0c0f0f] border border-[#282a2b] text-[#d0c5af] hover:text-[#f2ca50]'
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}

        {/* Custom Collections Created in Admin */}
        {collections.map(col => {
          const isSel = selectedCategory === col.id;
          return (
            <button
              key={col.id}
              onClick={() => setSelectedCategory(col.id)}
              className={`px-4 py-2 rounded-full text-xs font-label-caps uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSel
                  ? 'bg-[#f2ca50] text-black font-bold shadow-md'
                  : 'bg-[#1e1e12] border border-[#d4af37]/40 text-[#f2ca50] hover:bg-[#d4af37]/20'
              }`}
            >
              <span className="material-symbols-outlined text-sm">folder_special</span>
              <span>{col.name}</span>
            </button>
          );
        })}
      </div>

      {/* Showing count indicator */}
      <div className="flex justify-between items-center mb-6">
        <span className="font-label-caps text-xs text-[#99907c] uppercase tracking-wider">
          Showing {displayedProducts.length} handcrafted {displayedProducts.length === 1 ? 'piece' : 'pieces'}
        </span>
        {selectedCategory !== 'all' && (
          <button 
            onClick={() => setSelectedCategory('all')}
            className="text-[10px] font-label-caps text-[#f2ca50] uppercase hover:underline"
          >
            Reset Category Filter
          </button>
        )}
      </div>

      {/* Grid Layout */}
      {displayedProducts.length === 0 ? (
        <div className="text-center py-20 bg-[#0c0f0f] border border-[#282a2b] rounded-2xl p-8">
          <span className="material-symbols-outlined text-4xl text-[#99907c] mb-3">inventory_2</span>
          <h3 className="font-headline text-xl text-[#e2e2e2] mb-1">No Pieces Found</h3>
          <p className="text-xs text-[#99907c] max-w-md mx-auto mb-4">
            There are currently no items in this category or collection matching your search.
          </p>
          <button 
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="bg-[#d4af37] text-black text-xs font-label-caps font-bold px-5 py-2.5 rounded-full uppercase"
          >
            View All Catalog Items
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {displayedProducts.map((product) => {
            const isWished = wishlist.includes(product.id);
            const isBento = product.isBentoLarge;

            return (
              <article 
                key={product.id}
                className={`product-card rounded-xl overflow-hidden flex flex-col group relative border border-[#282a2b] hover:border-[#f2ca50]/50 transition-all ${
                  isBento ? 'md:row-span-2 col-span-2 md:col-span-1 lg:col-span-1' : ''
                }`}
              >
                {/* Wishlist button */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product.id);
                  }}
                  className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-colors ${
                    isWished 
                      ? 'text-[#f2ca50] bg-[#121414]/80' 
                      : 'text-[#e2e2e2] hover:text-[#f2ca50] bg-black/50'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: isWished ? "'FILL' 1" : "'FILL' 0" }}>
                    favorite
                  </span>
                </button>

                {/* Badge Tag */}
                {product.badge && (
                  <span className="absolute top-3 left-3 z-10 bg-[#d4af37] text-black text-[8px] font-label-caps font-bold px-2 py-0.5 rounded uppercase">
                    {product.badge}
                  </span>
                )}

                {/* Stock Tag */}
                {!product.inStock && (
                  <span className="absolute top-9 left-3 z-10 bg-red-900/90 text-red-200 text-[8px] font-label-caps font-bold px-2 py-0.5 rounded uppercase border border-red-500/30">
                    OUT OF STOCK
                  </span>
                )}

                <div 
                  onClick={() => onSelectProduct(product)}
                  className={`relative overflow-hidden cursor-pointer bg-[#0c0f0f] ${
                    isBento ? 'aspect-[4/5] md:aspect-auto md:h-full min-h-[300px]' : 'aspect-[4/5]'
                  }`}
                >
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      !product.inStock ? 'opacity-60 grayscale-[30%]' : ''
                    }`}
                  />
                </div>

                <div 
                  onClick={() => onSelectProduct(product)}
                  className="p-4 flex flex-col flex-grow bg-[#0D0D0D] cursor-pointer"
                >
                  <span className="font-label-caps text-[10px] text-[#99907c] uppercase tracking-widest mb-1 flex items-center justify-between">
                    <span>{product.brand}</span>
                    <span className="text-[#f2ca50]">{product.category}</span>
                  </span>

                  <h3 className="font-sans text-sm text-[#e2e2e2] line-clamp-2 mb-2 flex-grow group-hover:text-[#f2ca50] transition-colors font-medium">
                    {product.name}
                  </h3>

                  <div className="flex justify-between items-center mt-auto pt-2 border-t border-[#1A1A1A]/80">
                    <span className="font-price text-base text-[#f2ca50] font-semibold">
                      ${product.price.toLocaleString()}
                    </span>
                    <div className="flex items-center gap-1 text-[#f2ca50]">
                      <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="font-label-caps text-[11px] text-[#e2e2e2]">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Floating Action Button for Filters */}
      <button 
        onClick={onOpenFilter}
        className="fixed bottom-20 md:bottom-8 right-6 z-40 bg-[#f2ca50] text-black rounded-full px-6 py-3.5 flex items-center gap-2 shadow-[0_4px_25px_rgba(212,175,55,0.4)] hover:scale-105 transition-transform font-bold"
      >
        <span className="material-symbols-outlined text-lg">tune</span>
        <span className="font-label-caps text-xs uppercase tracking-wider">Filter & Sort</span>
      </button>
    </div>
  );
};
