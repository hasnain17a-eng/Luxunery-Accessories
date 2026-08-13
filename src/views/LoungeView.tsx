import React, { useState } from 'react';
import { Review, CommunityStyle } from '../types';

interface LoungeViewProps {
  reviews: Review[];
  communityStyles: CommunityStyle[];
  onSelectProductByName: (name: string) => void;
}

export const LoungeView: React.FC<LoungeViewProps> = ({
  reviews,
  communityStyles,
  onSelectProductByName
}) => {
  const [filterType, setFilterType] = useState<string>('all');
  const [activeVideoModal, setActiveVideoModal] = useState<boolean>(false);
  const [selectedStyle, setSelectedStyle] = useState<CommunityStyle | null>(null);

  const filteredReviews = reviews.filter(r => {
    if (filterType === 'photos') return r.type === 'photo';
    if (filterType === 'video') return r.type === 'unboxing';
    if (filterType === 'verified') return r.isVerified;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-8 pb-32">
      {/* Hero Section */}
      <section className="text-center my-6">
        <span className="font-label-caps text-xs text-[#f2ca50] uppercase tracking-[0.2em] mb-2 block">
          The Luxunery Lounge
        </span>
        <h2 className="font-headline text-3xl md:text-5xl text-[#e2e2e2] mb-3">Community Hub</h2>
        <p className="font-sans text-sm md:text-base text-[#d0c5af] max-w-2xl mx-auto leading-relaxed">
          Explore unfiltered styling moments, video unboxings, and verified reviews from the Luxunery community.
        </p>
      </section>

      {/* Filter & Sorting Bar */}
      <section className="flex flex-col md:flex-row justify-between items-center gap-4 border-y border-[#1A1A1A] py-3 sticky top-[72px] bg-[#121414]/90 backdrop-blur-md z-30 mb-8">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
          <button 
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded text-xs font-label-caps whitespace-nowrap transition-colors ${
              filterType === 'all' 
                ? 'border border-[#f2ca50] text-[#f2ca50] bg-[#f2ca50]/10' 
                : 'border border-[#1A1A1A] text-[#d0c5af] hover:border-[#f2ca50]/50'
            }`}
          >
            All Media
          </button>
          <button 
            onClick={() => setFilterType('photos')}
            className={`px-4 py-2 rounded text-xs font-label-caps whitespace-nowrap transition-colors ${
              filterType === 'photos' 
                ? 'border border-[#f2ca50] text-[#f2ca50] bg-[#f2ca50]/10' 
                : 'border border-[#1A1A1A] text-[#d0c5af] hover:border-[#f2ca50]/50'
            }`}
          >
            Photos Only
          </button>
          <button 
            onClick={() => setFilterType('video')}
            className={`px-4 py-2 rounded text-xs font-label-caps whitespace-nowrap transition-colors ${
              filterType === 'video' 
                ? 'border border-[#f2ca50] text-[#f2ca50] bg-[#f2ca50]/10' 
                : 'border border-[#1A1A1A] text-[#d0c5af] hover:border-[#f2ca50]/50'
            }`}
          >
            Video Unboxings
          </button>
          <button 
            onClick={() => setFilterType('verified')}
            className={`px-4 py-2 rounded text-xs font-label-caps whitespace-nowrap transition-colors flex items-center gap-1 ${
              filterType === 'verified' 
                ? 'border border-[#f2ca50] text-[#f2ca50] bg-[#f2ca50]/10' 
                : 'border border-[#1A1A1A] text-[#d0c5af] hover:border-[#f2ca50]/50'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">verified</span>
            Verified Purchases
          </button>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <span className="text-xs font-label-caps text-[#d0c5af]">Sort by:</span>
          <select className="bg-transparent border-none text-[#e2e2e2] text-xs font-sans focus:ring-0 cursor-pointer">
            <option className="bg-[#121414] text-[#e2e2e2]">Most Helpful</option>
            <option className="bg-[#121414] text-[#e2e2e2]">Highest Rated</option>
            <option className="bg-[#121414] text-[#e2e2e2]">Newest First</option>
          </select>
        </div>
      </section>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Featured Review / Video */}
        {filteredReviews.find(r => r.type === 'unboxing') && (
          <article className="md:col-span-8 glass-panel rounded-lg overflow-hidden flex flex-col relative group border border-[#1A1A1A]">
            <div className="relative w-full h-80 md:h-[480px] overflow-hidden bg-[#0D0D0D]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBhPuXm71i17q5ghIWNkSMNNgoxMWza28QmeEyBMgdBzSZKlq7HvkQbl66olF55tDLY1Jp99SbZ9fbLHjbVBdw9QsuLE6U6aFiOi9d-oFbY0vsUG6fZ5jeZmzDWlmZLsQ4eTwCGJ6Xz2u1IppCnGqcFyGjszANqiXVYuJLmwvtTERQRDILpZ_a1H_poD2NU8VtAjPYDkgkvwDB31oB_1rnC4lImk7JuSC6nLoCnHRtu8vTKuv_f46_"
                alt="Unboxing preview"
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
              
              <button 
                onClick={() => setActiveVideoModal(true)}
                className="absolute inset-0 m-auto w-16 h-16 bg-[#f2ca50]/20 backdrop-blur-md border border-[#f2ca50]/50 rounded-full flex items-center justify-center text-[#f2ca50] transition-transform hover:scale-110 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                aria-label="Play video"
              >
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  play_arrow
                </span>
              </button>

              <div className="absolute top-4 left-4 bg-[#121414]/80 backdrop-blur px-3 py-1 rounded text-xs font-label-caps text-[#f2ca50] border border-[#f2ca50]/30 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">movie</span>
                Unboxing Video
              </div>
            </div>

            <div className="p-6 flex flex-col gap-4 relative z-10 bg-[#0D0D0D]">
              <div className="flex justify-between items-start">
                <div>
                  <h3 
                    onClick={() => onSelectProductByName('Obsidian Chronograph Series IV')}
                    className="text-xl font-headline text-[#e2e2e2] hover:text-[#f2ca50] cursor-pointer transition-colors"
                  >
                    The Obsidian Chronograph
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex text-[#f2ca50]">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      ))}
                    </div>
                    <span className="text-xs font-label-caps text-[#d0c5af]">Elena R. • Verified Purchase</span>
                  </div>
                </div>
              </div>

              <p className="text-sm font-sans text-[#d0c5af] leading-relaxed">
                "The weight of this timepiece is incredible. The unboxing experience felt like opening a vault. The matte black finish against the subtle gold indices is exactly what I was looking for. Perfect for evening events."
              </p>

              <div className="flex items-center gap-6 mt-2 text-xs font-label-caps text-[#d0c5af]">
                <button className="flex items-center gap-1.5 hover:text-[#f2ca50] transition-colors">
                  <span className="material-symbols-outlined text-[16px]">thumb_up</span>
                  <span>124 Helpful</span>
                </button>
                <button 
                  onClick={() => alert("Review link copied to clipboard.")}
                  className="flex items-center gap-1.5 hover:text-[#e2e2e2] transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">share</span>
                  <span>Share</span>
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Standard Review Cards Column */}
        <div className="md:col-span-4 flex flex-col gap-4">
          {reviews.filter(r => r.type !== 'unboxing').map((review) => (
            <article 
              key={review.id}
              className="glass-panel p-6 rounded-lg flex flex-col gap-3 border border-[#1A1A1A] hover:border-[#333535] transition-colors"
            >
              <div className="flex items-center gap-3">
                {review.avatar ? (
                  <div className="w-10 h-10 rounded-full bg-[#333535] border border-[#f2ca50]/30 overflow-hidden shrink-0">
                    <img src={review.avatar} alt={review.author} className="w-full h-full object-cover grayscale" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#333535] border border-[#f2ca50]/30 flex items-center justify-center text-[#e2e2e2] font-headline text-lg shrink-0">
                    {review.author[0]}
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-[#e2e2e2]">{review.author}</p>
                  <p className="text-[11px] font-label-caps text-[#f2ca50] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">verified</span>
                    Verified Buyer
                  </p>
                </div>
              </div>

              <div className="flex text-[#f2ca50]">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>

              <h4 
                onClick={() => onSelectProductByName(review.productTitle)}
                className="text-base font-headline text-[#e2e2e2] hover:text-[#f2ca50] cursor-pointer transition-colors"
              >
                {review.productTitle}
              </h4>

              <p className="text-xs font-sans text-[#d0c5af] leading-relaxed flex-grow">
                "{review.text}"
              </p>

              <div className="pt-3 border-t border-[#1A1A1A]">
                <button className="flex items-center gap-1 text-[11px] font-label-caps text-[#d0c5af] hover:text-[#f2ca50] transition-colors">
                  <span className="material-symbols-outlined text-[14px]">thumb_up</span>
                  <span>{review.helpfulCount} Helpful</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Community Styles Gallery */}
        <div className="md:col-span-12 mt-8">
          <div className="border-b border-[#1A1A1A] pb-3 mb-6 flex justify-between items-end">
            <div>
              <h3 className="text-2xl font-headline text-[#e2e2e2]">Community Styles</h3>
              <p className="text-xs text-[#d0c5af] mt-0.5">Real client photography tagged with #LuxuneryAccessories</p>
            </div>
            <a href="#gallery" onClick={(e) => { e.preventDefault(); alert("Viewing full client gallery."); }} className="text-xs font-label-caps text-[#f2ca50] hover:underline">
              View Gallery
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {communityStyles.map((style) => (
              <div 
                key={style.id}
                onClick={() => setSelectedStyle(style)}
                className="relative group overflow-hidden rounded-lg border border-[#1A1A1A] aspect-square bg-[#0D0D0D] cursor-pointer"
              >
                <img 
                  src={style.image} 
                  alt={style.alt}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-xs font-medium text-[#e2e2e2]">{style.title}</p>
                  <p className="text-[10px] font-label-caps text-[#f2ca50]">{style.author}</p>
                  <button className="mt-2 bg-[#f2ca50] text-black px-3 py-1.5 rounded text-[10px] font-label-caps uppercase font-bold flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">visibility</span>
                    View Piece
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#0D0D0D] border border-[#f2ca50]/30 rounded-xl overflow-hidden p-6">
            <button 
              onClick={() => setActiveVideoModal(false)}
              className="absolute top-4 right-4 text-[#e2e2e2] hover:text-[#f2ca50] p-2"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="aspect-video bg-black rounded flex flex-col items-center justify-center text-center p-8 mb-4 border border-[#333535]">
              <span className="material-symbols-outlined text-5xl text-[#f2ca50] mb-3 animate-pulse">
                play_circle
              </span>
              <h4 className="font-headline text-xl text-[#e2e2e2] mb-1">Obsidian Chronograph Unboxing Experience</h4>
              <p className="text-xs text-[#d0c5af]">Streamed directly in high-definition 4K HDR</p>
            </div>
            <div className="flex justify-between items-center text-xs text-[#d0c5af]">
              <span>Reviewed by Elena R.</span>
              <button 
                onClick={() => {
                  setActiveVideoModal(false);
                  onSelectProductByName('Obsidian Chronograph Series IV');
                }}
                className="bg-[#d4af37] text-black px-4 py-2 rounded font-label-caps uppercase font-bold"
              >
                Shop This Timepiece
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal for Community Style */}
      {selectedStyle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-[#0D0D0D] border border-[#f2ca50]/30 rounded-xl overflow-hidden p-6">
            <button 
              onClick={() => setSelectedStyle(null)}
              className="absolute top-4 right-4 text-[#e2e2e2] hover:text-[#f2ca50]"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="aspect-square rounded overflow-hidden mb-4 border border-[#1A1A1A]">
              <img src={selectedStyle.image} alt={selectedStyle.alt} className="w-full h-full object-cover" />
            </div>
            <h4 className="font-headline text-lg text-[#e2e2e2]">{selectedStyle.title}</h4>
            <p className="text-xs text-[#f2ca50] font-label-caps mb-3">Styled by {selectedStyle.author}</p>
            <p className="text-xs text-[#d0c5af] mb-4">Featured Item: {selectedStyle.productName}</p>
            <button 
              onClick={() => {
                setSelectedStyle(null);
                onSelectProductByName(selectedStyle.productName);
              }}
              className="w-full bg-[#d4af37] text-black py-3 rounded font-label-caps text-xs uppercase font-bold"
            >
              Explore {selectedStyle.productName}
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-center mt-12">
        <button className="px-8 py-3.5 bg-transparent border border-[#f2ca50] text-[#e2e2e2] font-label-caps text-xs hover:bg-[#f2ca50]/10 transition-colors rounded uppercase tracking-widest">
          Load More Reviews
        </button>
      </div>
    </div>
  );
};
