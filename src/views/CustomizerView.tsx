import React, { useState } from 'react';
import { Product, CustomizerConfig } from '../types';

interface CustomizerViewProps {
  onAddToCart: (product: Product, config: CustomizerConfig) => void;
  onNavigateBack: () => void;
}

export const CustomizerView: React.FC<CustomizerViewProps> = ({
  onAddToCart,
  onNavigateBack
}) => {
  const [caseMaterial, setCaseMaterial] = useState<'Rose Gold' | 'Platinum' | 'Carbon'>('Rose Gold');
  const [dialColor, setDialColor] = useState<'Obsidian Black' | 'Midnight Blue' | 'Silver Guilloché'>('Obsidian Black');
  const [strap, setStrap] = useState<'Black Alligator Leather' | 'Brown Calfskin' | 'Rose Gold Bracelet'>('Black Alligator Leather');
  const [isRotating, setIsRotating] = useState<boolean>(false);
  const [arModal, setArModal] = useState<boolean>(false);

  const basePrice = 12450;
  const strapAddon = strap === 'Rose Gold Bracelet' ? 2500 : 0;
  const caseAddon = caseMaterial === 'Platinum' ? 1200 : caseMaterial === 'Carbon' ? 800 : 0;
  const totalPrice = basePrice + strapAddon + caseAddon;

  // Customizer Base Product
  const baseProduct: Product = {
    id: 'obsidian-chronograph-custom',
    name: 'The Obsidian Chronograph (Custom)',
    brand: 'LUXUNERY BESPOKE',
    category: 'timepieces',
    price: totalPrice,
    rating: 5.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtLWu-ZoIDCrWpoELj_59I01moUAqyiEltbcx95NZubXjuFqfynNFeuqZtRnwAkRG-j8St4rIb-l3YcFkQyR1R4G6E86sirFbCVr55UJcicVcnUDErUSCRcLJ5tnrIpZBesPKKIZt4x24hVArss1Za5XQMRWImM2yQXM3ph_JxvjYF5BaXsweMpMcj6bJEqEtNz1pyKiPML1PvhemCp9ARnKdzYl3A97vU45oXYk5PYlproaMwNBM2',
    description: 'Custom skeleton luxury chronograph watch configured in 18k Rose Gold, Platinum or Carbon.',
    refCode: 'LX-BESPOKE-CHRONO',
    inStock: true
  };

  const handleAddToCart = () => {
    onAddToCart(baseProduct, {
      caseMaterial,
      dialColor,
      strap,
      priceDelta: strapAddon + caseAddon
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#121414] font-sans pb-28 lg:pb-0">
      {/* Task-focused Context Header */}
      <header className="sticky top-0 w-full z-40 bg-[#121414]/90 backdrop-blur-md border-b border-[#333535]/50 py-4 px-5 md:px-10">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <button 
            onClick={onNavigateBack}
            className="text-[#e2e2e2] hover:text-[#f2ca50] transition-colors flex items-center gap-2 group font-label-caps text-xs"
          >
            <span className="material-symbols-outlined text-xl group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            <span className="hidden sm:inline">BACK TO COLLECTION</span>
          </button>
          <h1 className="font-headline text-xl text-[#f2ca50]">Interactive 360 Configurator</h1>
          <div className="w-8" />
        </div>
      </header>

      {/* Main Content Split Area */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] mx-auto w-full">
        {/* Left Visualization Canvas */}
        <div className="w-full lg:w-3/5 min-h-[380px] lg:min-h-[650px] relative bg-[#0c0f0f] flex items-center justify-center p-6 lg:p-16 overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute w-[320px] h-[320px] bg-[#f2ca50]/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Watch Floating Image */}
          <div className={`relative w-full max-w-md aspect-square z-10 transition-all duration-700 ${
            isRotating ? 'animate-spin opacity-90 scale-95' : 'hover:scale-105'
          }`}>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtLWu-ZoIDCrWpoELj_59I01moUAqyiEltbcx95NZubXjuFqfynNFeuqZtRnwAkRG-j8St4rIb-l3YcFkQyR1R4G6E86sirFbCVr55UJcicVcnUDErUSCRcLJ5tnrIpZBesPKKIZt4x24hVArss1Za5XQMRWImM2yQXM3ph_JxvjYF5BaXsweMpMcj6bJEqEtNz1pyKiPML1PvhemCp9ARnKdzYl3A97vU45oXYk5PYlproaMwNBM2"
              alt="Skeleton Chronograph Customizer"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>

          {/* Action Overlay Floating Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-20">
            <button 
              onClick={() => setArModal(true)}
              className="w-12 h-12 rounded-full bg-[#1e2020]/80 backdrop-blur border border-[#f2ca50]/30 flex items-center justify-center text-[#e2e2e2] hover:text-[#f2ca50] hover:border-[#f2ca50] transition-all shadow-lg"
              title="View in AR"
            >
              <span className="material-symbols-outlined text-xl">view_in_ar</span>
            </button>
            <button 
              onClick={() => {
                setIsRotating(true);
                setTimeout(() => setIsRotating(false), 2000);
              }}
              className="w-12 h-12 rounded-full bg-[#1e2020]/80 backdrop-blur border border-[#f2ca50]/30 flex items-center justify-center text-[#e2e2e2] hover:text-[#f2ca50] hover:border-[#f2ca50] transition-all shadow-lg"
              title="360 Rotation Preview"
            >
              <span className="material-symbols-outlined text-xl">360</span>
            </button>
          </div>
        </div>

        {/* Right Customizer Panel */}
        <div className="w-full lg:w-2/5 bg-[#1e2020] p-6 md:p-10 flex flex-col justify-between border-l border-[#333535]/50 overflow-y-auto">
          <div className="space-y-8">
            {/* Header & Dynamic Price */}
            <div>
              <p className="font-label-caps text-xs text-[#d0c5af] tracking-widest mb-1 uppercase">
                CUSTOM CONFIGURATION
              </p>
              <h2 className="font-headline text-2xl md:text-3xl text-[#e2e2e2] mb-3">
                The Obsidian Chronograph
              </h2>
              <div className="flex items-baseline gap-2">
                <span className="text-xl text-[#f2ca50] font-headline">$</span>
                <span className="text-4xl md:text-5xl font-price text-[#f2ca50] font-bold tracking-tight">
                  {totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Case Material */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-label-caps text-[#e2e2e2] uppercase tracking-wider">Case Material</h3>
                <span className="text-xs font-label-caps text-[#f2ca50]">{caseMaterial}</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'Rose Gold', name: 'Rose Gold', gradient: 'from-[#E0BFB8] to-[#C08A7C]' },
                  { id: 'Platinum', name: 'Platinum', gradient: 'from-[#E5E4E2] to-[#B0B0B0]' },
                  { id: 'Carbon', name: 'Carbon', gradient: 'from-[#2A2A2A] to-[#111111]' }
                ].map((mat) => (
                  <button
                    key={mat.id}
                    onClick={() => setCaseMaterial(mat.id as any)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-lg border bg-[#1a1c1c] transition-all ${
                      caseMaterial === mat.id
                        ? 'border-[#f2ca50] shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                        : 'border-[#333535] hover:border-[#f2ca50]/50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${mat.gradient} shadow-inner`} />
                    <span className={`text-[11px] font-label-caps ${caseMaterial === mat.id ? 'text-[#f2ca50] font-semibold' : 'text-[#d0c5af]'}`}>
                      {mat.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dial Palette */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-label-caps text-[#e2e2e2] uppercase tracking-wider">Dial Palette</h3>
                <span className="text-xs font-label-caps text-[#f2ca50]">{dialColor}</span>
              </div>
              <div className="flex gap-4">
                {[
                  { id: 'Obsidian Black', name: 'Obsidian Black', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5z4TskGTshtYkCXdGDBaSe2S5VPuw5CPKT_pa2wUKmidGjPyYtO89yVx0m0OLSZ1-aD9uLSkVXxwLW0CUEwal8YqyrCIfY7oqrZuDPwS6l2zS1yNhNCLmWPThHMD8wg6j2glovBinN73uToOcw0YbgnpGR0frdl8cra5RrOwQ1_UahoRl3tO7v-C-M9cCtVWbmUXlIH5ZEjjXpO0l_IWo3cjU2LhSzYuTMUYlhCOQZUDGvjV336eE' },
                  { id: 'Midnight Blue', name: 'Midnight Blue', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNX_YPSXrypKFN34zoSXF5gvU6mBfauG5zCi2pzETY4tB2W9NverYGRD102CTzhc0s92If170ng2o-Ipf8spqh0BhzyVPJd9DWZE9VlgX6XusbzapViT4ym0fCt2o3zgAQ8L3K98j_rhaGo66fqTpZi5GqvLZKW_xglHviWOdUFkb8Xgz7lH9X6O1XZywPFs8yzcZYj_qu2AcEZRBxQlVkIfNTuY8PeR0uBajPVHqcLhOhFmJJ2OS5' },
                  { id: 'Silver Guilloché', name: 'Silver Guilloché', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXcbf0LHbWmow7PRSUIE3dTo0yaajjxqcP_SCQb2W74aUVLu-iOLsyt6WiClgU-7NcrVLF6AeFo-jcZmKsirQUr-7YAhF8cXqkKMW1-uUv6l7L64dPsol69grwsB5alFGDctzWO16c4wNJ_8mMLUNZiLuf8uy4P1yXBy_GAqvq-rfEtsrwKH92k6rDiEz2L9og0AR9lh4bIRKgI2CuHI1gvjse9Dry22crHC0dO5_fO7TkgZsXLrtM' }
                ].map((dial) => (
                  <button
                    key={dial.id}
                    onClick={() => setDialColor(dial.id as any)}
                    className={`w-14 h-14 rounded-full p-1 border-2 transition-all ${
                      dialColor === dial.id ? 'border-[#f2ca50] scale-110' : 'border-[#333535] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={dial.img} alt={dial.name} className="w-full h-full rounded-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Strap Selection */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-label-caps text-[#e2e2e2] uppercase tracking-wider">Strap Selection</h3>
                <span className="text-xs font-label-caps text-[#f2ca50]">{strap}</span>
              </div>
              <div className="space-y-3">
                {[
                  { id: 'Black Alligator Leather', label: 'Black Alligator Leather', price: 'Included', bg: 'bg-[#1A1A1A]' },
                  { id: 'Brown Calfskin', label: 'Brown Calfskin', price: 'Included', bg: 'bg-[#3E2723]' },
                  { id: 'Rose Gold Bracelet', label: 'Rose Gold Bracelet', price: '+$2,500', bg: 'bg-gradient-to-r from-[#E0BFB8] to-[#C08A7C]' }
                ].map((st) => (
                  <label
                    key={st.id}
                    onClick={() => setStrap(st.id as any)}
                    className={`flex items-center justify-between p-3.5 rounded-lg border cursor-pointer transition-all ${
                      strap === st.id
                        ? 'border-[#f2ca50] bg-[#282a2b]'
                        : 'border-[#333535] bg-[#1a1c1c] hover:border-[#f2ca50]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-7 rounded border border-white/10 ${st.bg}`} />
                      <span className="text-xs font-sans text-[#e2e2e2] font-medium">{st.label}</span>
                    </div>
                    <span className={`text-xs font-label-caps ${strap === st.id ? 'text-[#f2ca50]' : 'text-[#d0c5af]'}`}>
                      {st.price}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Checkout CTA */}
          <div className="pt-8 border-t border-[#333535] mt-8 flex gap-3">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-[#d4af37] text-black h-14 rounded font-label-caps text-xs font-bold uppercase tracking-widest hover:bg-[#e9c349] transition-all flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(212,175,55,0.3)]"
            >
              <span>ADD TO CART</span>
              <span className="material-symbols-outlined text-base">shopping_bag</span>
            </button>
          </div>
        </div>
      </div>

      {/* AR Modal */}
      {arModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-[#0D0D0D] border border-[#f2ca50]/40 rounded-xl p-6 text-center">
            <button 
              onClick={() => setArModal(false)}
              className="absolute top-4 right-4 text-[#e2e2e2] hover:text-[#f2ca50]"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <span className="material-symbols-outlined text-5xl text-[#f2ca50] mb-3">
              view_in_ar
            </span>
            <h3 className="font-headline text-2xl text-[#e2e2e2] mb-2">Augmented Reality Try-On</h3>
            <p className="text-xs text-[#d0c5af] mb-6 leading-relaxed">
              Scan the QR code with your mobile camera to project <b>The Obsidian Chronograph</b> directly onto your wrist.
            </p>
            <div className="w-48 h-48 mx-auto bg-white p-3 rounded-lg mb-6 flex items-center justify-center">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://luxunery.app/try-on" 
                alt="AR QR Code" 
                className="w-full h-full"
              />
            </div>
            <button 
              onClick={() => setArModal(false)}
              className="w-full bg-[#d4af37] text-black py-3 rounded font-label-caps text-xs uppercase font-bold"
            >
              Close AR Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
