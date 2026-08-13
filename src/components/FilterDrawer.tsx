import React, { useState } from 'react';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: { material: string; priceRange: [number, number]; category: string }) => void;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  onApply
}) => {
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(20000);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Card */}
      <div className="relative w-full max-w-lg bg-[#282a2b] border-t sm:border border-[#333535] rounded-t-[24px] sm:rounded-2xl shadow-2xl p-6 z-10 max-h-[85vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6 pb-3 border-b border-[#333535]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#f2ca50]">tune</span>
            <h2 className="font-headline text-xl text-[#f2ca50]">Filters & Refinement</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-[#d0c5af] hover:text-[#f2ca50] p-1.5 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="space-y-6">
          {/* Category Section */}
          <div>
            <label className="block text-xs font-label-caps uppercase tracking-widest text-[#d0c5af] mb-3">
              Category
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['All', 'timepieces', 'jewelry', 'rings', 'accessories', 'leather'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 text-xs font-label-caps uppercase rounded border transition-colors ${
                    selectedCategory === cat
                      ? 'border-[#f2ca50] bg-[#f2ca50]/10 text-[#f2ca50]'
                      : 'border-[#333535] text-[#e2e2e2] hover:border-[#f2ca50]/50'
                  }`}
                >
                  {cat === 'timepieces' ? 'High-End Timepieces' : cat === 'jewelry' ? 'Diamond Jewelry' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Material Preference */}
          <div>
            <label className="block text-xs font-label-caps uppercase tracking-widest text-[#d0c5af] mb-3">
              Material & Craftsmanship
            </label>
            <div className="flex flex-wrap gap-2">
              {['All', '18k Gold', 'Platinum', 'Obsidian Slate', 'Calfskin Leather', 'Titanium'].map((mat) => (
                <button
                  key={mat}
                  onClick={() => setSelectedMaterial(mat)}
                  className={`px-3 py-2 text-xs font-label-caps rounded border transition-colors ${
                    selectedMaterial === mat
                      ? 'border-[#f2ca50] bg-[#f2ca50]/10 text-[#f2ca50]'
                      : 'border-[#333535] text-[#e2e2e2] hover:border-[#f2ca50]/50'
                  }`}
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-label-caps uppercase tracking-widest text-[#d0c5af]">
                Max Price (USD)
              </label>
              <span className="text-sm font-price text-[#f2ca50] font-semibold">
                Up to ${maxPrice.toLocaleString()}
              </span>
            </div>
            <input 
              type="range" 
              min="300" 
              max="20000" 
              step="500" 
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#f2ca50] bg-[#121414] h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#99907c] mt-1 font-label-caps">
              <span>$300</span>
              <span>$20,000+</span>
            </div>
          </div>

          {/* Accordion Guides */}
          <div className="border-t border-[#333535] pt-4 space-y-2">
            <button className="flex justify-between items-center w-full py-2 text-left text-xs font-label-caps uppercase text-[#d0c5af] hover:text-[#f2ca50]">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">straighten</span>
                Size Guide & Ring Chart
              </span>
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
            <button className="flex justify-between items-center w-full py-2 text-left text-xs font-label-caps uppercase text-[#d0c5af] hover:text-[#f2ca50]">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                Carat & Diamond Certification
              </span>
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-8 pt-4 border-t border-[#333535] flex gap-3">
          <button 
            onClick={() => {
              setSelectedMaterial('All');
              setSelectedCategory('All');
              setMaxPrice(20000);
            }}
            className="flex-1 py-3 px-4 border border-[#f2ca50]/40 text-[#e2e2e2] rounded font-label-caps text-xs uppercase tracking-wider hover:border-[#f2ca50] transition-colors"
          >
            Clear All
          </button>
          <button 
            onClick={() => {
              onApply({
                material: selectedMaterial,
                priceRange: [0, maxPrice],
                category: selectedCategory
              });
              onClose();
            }}
            className="flex-[2] py-3 px-4 bg-[#d4af37] text-black font-label-caps text-xs font-bold uppercase tracking-wider hover:bg-[#e9c349] transition-colors rounded shadow-lg"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
