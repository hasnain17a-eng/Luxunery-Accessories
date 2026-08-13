import React, { useState } from 'react';
import { Product, CustomCollection, OrderDetails, OrderStatus } from '../types';

interface AdminViewProps {
  products: Product[];
  onAddProduct: (newProduct: Product) => void;
  onUpdateProduct: (updatedProduct: Product) => void;
  onDeleteProduct: (productId: string) => void;
  collections: CustomCollection[];
  onAddCollection: (newCol: CustomCollection) => void;
  onUpdateCollection: (updatedCol: CustomCollection) => void;
  onDeleteCollection: (colId: string) => void;
  orders: OrderDetails[];
  onUpdateOrderStatus: (orderNumber: string, status: OrderStatus, trackingNumber?: string) => void;
  onNavigateToView?: (view: any) => void;
}

// High-resolution luxury image presets for quick accessory & item uploading
const PRESET_ACCESSORY_IMAGES = [
  {
    name: 'Geometria Gold Cufflinks',
    category: 'accessories',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeHBiY9CuuJKB_Bklm3Ai6WnTGs5g75mCJvaP2QJZrvKzim6BwMJVa5_GDKDgQlHxhpg8kSTj9-G6GQnf16Tae4K2ro6w01xZa8ZlycVfUgrpEKQmrq-eQutc90zEKTPf5FfebGAHHw4y5JGwEChMEmzg3UCW-mKj--jIidbxUT14bOIN0uZn17mPEIANzACCeoO3PdM3U8CsN0Xm4HXMBsd2zIce0B99eH7qkx0jpTE0QB76X0R3j'
  },
  {
    name: 'Heritage Knot Cufflinks',
    category: 'accessories',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdYU-3RLWhGfna_T_baYKpZNvR6PgJUGw7BfIkaMhwNbc4FALPpGN860OdNUQKz625mlt9dSYr0QELmawUJsJAD6yjzw-vfSSXC9Tqdgw-KuWCWoJvmgE6RLLDu7o_vXVKfRFc11_JCOest8zvxiwdOJr5a7HOJLQFw6HuhTgCCmProY_tqbfUPkghVUbZJC5YpwmQzQktW3RhD0CvyRulcjzEhpDxXYg_5Cnv6bG4EFT_xMzoJlKK'
  },
  {
    name: 'Aura Solid Gold Clip',
    category: 'accessories',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXbXdwHTqtyidqh1KJDYet90qYVFdfFF58epd6OtiJwLHEeqFk3cKzqg6rk3XR6pMUOMvfD7eY9bgIIwRs0TcZW0zVEGKYpKlRYE0OOM9u256XmKOkQ9lBhSFmnppcvjSY0yLTD2iTmRDKyKKe-U4DP9LhPc-MO0wGA6LqfApou4EgXU1t2O_EhaRf4YF4aFSV01SxwlRzkttsKS5MQVo5sLhYofb_ejf2Q5Efv30s3K35ejg7NvH_'
  },
  {
    name: 'Vanguard Bifold Cardholder',
    category: 'leather',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7d1Mu6SoTf7FDg5sRd2g_jt4ifYxThN3wkIft2x0EatuiLNrtCH9MpDD5abJ32e5hUQolYf6OlwHB8Jg43jJhT5IPLgRwkkoVZaqp8WebabH60k-jlyFkccRUZ7tXAt1cAhV0lOINvfbZI4naazfYlTMJ2Riau7F4LPb2LYjlRTkhT5UgX6zKyzO_4N8yUnA2lQaQGM8b17fmH37aAkhluQiZi292MgSK9kCpJ8aZLl0IVL8ulk5f'
  },
  {
    name: 'Aura Solid Gold Band',
    category: 'rings',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ01ybpg1EH7MwlhHM_vO0GBiddb4YoBKJ3a_o9O8KpjRcFByzDk5a9qHq1RB-Kr-PIZE4u_1Rc06jniYEnc7G-_ByFWUFgnokmEBqqpResv0qJRO7NFygn0qT4cQ0t8j0xVN_IimVEDSqBQK_kNX7SpFaqqxRQ2wNeGoo62YtdwNtgtYLpxPe8yLgauQFqHG0evGagMGsGWLwLTivlTCz5b6zb_0mGuSQLcQJlN45FrRzQSg5tjU1'
  },
  {
    name: 'Eclipse Tennis Bracelet',
    category: 'jewelry',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdhfEX-RxALQgdlbXm5h5Qs62jnnyY3N4332ynrI_nngP44sKLb5jOjpJLq8UzJSYfx6wjnp_1LvuGVi78liue4JDb1BhPKIxQhd-Qf7pfUAGXgMdDnT1wchHDs1Tz58wAtuyIgrBpkHaMPVBme5RUQEtj8r2CMqP_5fCGc4wFwuqrHHoX_QdQLMqPuc717ztnjDQwPGMOqB_JHWxV4HE45PMRk11zzj3sdSTykRYqyDHsM6EhGv4f'
  }
];

export const AdminView: React.FC<AdminViewProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  collections,
  onAddCollection,
  onUpdateCollection,
  onDeleteCollection,
  orders,
  onUpdateOrderStatus,
  onNavigateToView
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'collections' | 'inventory' | 'orders'>('upload');
  const [notification, setNotification] = useState<{ text: string; actionText?: string; action?: () => void } | null>(null);

  // New Item / Accessory Form State
  const [itemName, setItemName] = useState('');
  const [brand, setBrand] = useState('AURELIUS');
  const [category, setCategory] = useState<'accessories' | 'timepieces' | 'jewelry' | 'rings' | 'leather'>('accessories');
  const [price, setPrice] = useState<number>(1250);
  const [description, setDescription] = useState('');
  const [refCode, setRefCode] = useState('LX-ACC-' + Math.floor(100 + Math.random() * 900));
  const [imageUrl, setImageUrl] = useState(PRESET_ACCESSORY_IMAGES[0].url);
  const [secondaryImageUrl, setSecondaryImageUrl] = useState('');
  const [badge, setBadge] = useState('NEW ARRIVAL');
  const [inStock, setInStock] = useState(true);
  const [isFeatured, setIsFeatured] = useState(true);
  const [selectedCollectionIds, setSelectedCollectionIds] = useState<string[]>([]);

  // Specs state
  const [movement, setMovement] = useState('N/A Handcrafted');
  const [diameter, setDiameter] = useState('Standard Size');
  const [material, setMaterial] = useState('18k Brushed Gold & Obsidian');
  const [waterResistance, setWaterResistance] = useState('50m / 5 ATM');
  const [powerReserve, setPowerReserve] = useState('N/A');

  // New Collection Form State
  const [colName, setColName] = useState('');
  const [colTagline, setColTagline] = useState('');
  const [colDesc, setColDesc] = useState('');
  const [colBanner, setColBanner] = useState(PRESET_ACCESSORY_IMAGES[0].url);
  const [colProductIds, setColProductIds] = useState<string[]>([]);

  // Inventory Filter & Editing Modal State
  const [inventorySearch, setInventorySearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Collection Editing Modal State
  const [editingCollection, setEditingCollection] = useState<CustomCollection | null>(null);

  const showToast = (text: string, actionText?: string, action?: () => void) => {
    setNotification({ text, actionText, action });
    setTimeout(() => setNotification(null), 5000);
  };

  // Submit New Item / Accessory
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim() || !imageUrl.trim()) {
      alert("Please provide an item name and image URL.");
      return;
    }

    const newId = itemName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-4);

    const newProd: Product = {
      id: newId,
      name: itemName,
      brand,
      category,
      price: Number(price),
      rating: 5.0,
      reviewCount: 1,
      image: imageUrl,
      secondaryImage: secondaryImageUrl || undefined,
      description: description || `Handfinished ${category} crafted with luxury materials and precision detail.`,
      refCode: refCode || `LX-${Math.floor(100 + Math.random() * 900)}`,
      inStock,
      badge: badge || undefined,
      isFeatured,
      collectionIds: selectedCollectionIds,
      specs: {
        movement,
        diameter,
        material,
        waterResistance: waterResistance || undefined,
        powerReserve: powerReserve || undefined
      }
    };

    onAddProduct(newProd);

    // If collections selected, update those collections to include this product
    selectedCollectionIds.forEach(colId => {
      const targetCol = collections.find(c => c.id === colId);
      if (targetCol && !targetCol.productIds.includes(newId)) {
        onUpdateCollection({
          ...targetCol,
          productIds: [...targetCol.productIds, newId]
        });
      }
    });

    showToast(
      `Successfully published "${itemName}" to ${category.toUpperCase()} catalog!`,
      'View Storefront',
      () => onNavigateToView?.('collections')
    );

    // Reset form defaults
    setItemName('');
    setDescription('');
    setRefCode('LX-ACC-' + Math.floor(100 + Math.random() * 900));
  };

  // Save Product Edits from Modal
  const handleSaveProductEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    onUpdateProduct(editingProduct);
    showToast(`Updated details for "${editingProduct.name}" in catalog!`);
    setEditingProduct(null);
  };

  // Create New Collection
  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colName.trim()) {
      alert("Please provide a collection name.");
      return;
    }

    const colId = colName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const newCol: CustomCollection = {
      id: colId,
      name: colName,
      tagline: colTagline || 'Bespoke Luxury Curation',
      description: colDesc || 'A special curated collection of handcrafted luxury pieces.',
      bannerImage: colBanner || PRESET_ACCESSORY_IMAGES[0].url,
      productIds: colProductIds,
      isFeatured: true,
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddCollection(newCol);
    showToast(
      `Created new collection "${colName}" with ${colProductIds.length} items!`,
      'View in Store',
      () => onNavigateToView?.('collections')
    );

    setColName('');
    setColTagline('');
    setColDesc('');
    setColProductIds([]);
  };

  // Save Collection Edits from Modal
  const handleSaveCollectionEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCollection) return;

    onUpdateCollection(editingCollection);
    showToast(`Updated collection "${editingCollection.name}"!`);
    setEditingCollection(null);
  };

  const filteredInventoryProducts = products.filter(p => {
    if (!inventorySearch.trim()) return true;
    const q = inventorySearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.refCode && p.refCode.toLowerCase().includes(q))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-8 min-h-screen">
      {/* Admin Studio Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#080909] border border-[#d4af37]/30 p-6 rounded-2xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8a7224] p-0.5 shadow-xl">
            <div className="w-full h-full rounded-[14px] bg-[#0c0f0f] flex items-center justify-center text-[#f2ca50]">
              <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#f2ca50] text-black text-[9px] font-label-caps uppercase font-bold px-2 py-0.5 rounded">
                ATELIER ADMIN STUDIO
              </span>
              <span className="text-[10px] text-[#99907c] font-label-caps">BOUTIQUE MANAGEMENT PORTAL</span>
            </div>
            <h1 className="font-headline text-2xl md:text-3xl text-[#e2e2e2] mt-1">Catalog & Collection Atelier</h1>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {onNavigateToView && (
            <button
              onClick={() => onNavigateToView('collections')}
              className="flex-1 md:flex-initial bg-[#1e2020] border border-[#d4af37]/40 text-[#f2ca50] hover:bg-[#d4af37]/10 px-5 py-2.5 rounded-lg text-xs font-label-caps uppercase tracking-wider transition-colors flex items-center justify-center gap-2 font-bold"
            >
              <span className="material-symbols-outlined text-base">storefront</span>
              <span>View Live Storefront</span>
            </button>
          )}
        </div>
      </div>

      {/* Notification Banner */}
      {notification && (
        <div className="mb-6 p-4 rounded-xl bg-[#d4af37]/20 border border-[#d4af37] text-[#f2ca50] text-xs font-label-caps uppercase tracking-wider flex items-center justify-between gap-3 animate-fade-in shadow-lg">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined">check_circle</span>
            <span>{notification.text}</span>
          </div>
          {notification.action && notification.actionText && (
            <button 
              onClick={notification.action}
              className="bg-[#d4af37] text-black px-3 py-1 rounded font-bold hover:bg-[#e9c349] transition-colors shrink-0"
            >
              {notification.actionText}
            </button>
          )}
        </div>
      )}

      {/* Admin Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#333535] pb-4 mb-8">
        {[
          { id: 'upload', label: 'Upload Item / Accessories', icon: 'add_circle' },
          { id: 'collections', label: `Custom Collections (${collections.length})`, icon: 'folder_special' },
          { id: 'inventory', label: `Catalog Inventory (${products.length})`, icon: 'inventory' },
          { id: 'orders', label: `Customer Orders (${orders.length})`, icon: 'local_shipping' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-label-caps uppercase tracking-wider transition-all ${
              activeTab === tab.id
                ? 'bg-[#d4af37] text-black font-bold shadow-lg shadow-[#d4af37]/10'
                : 'bg-[#0c0f0f] border border-[#282a2b] text-[#d0c5af] hover:border-[#f2ca50]/40 hover:text-[#f2ca50]'
            }`}
          >
            <span className="material-symbols-outlined text-lg">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: UPLOAD NEW ITEM / ACCESSORIES */}
      {activeTab === 'upload' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Upload Form */}
          <div className="lg:col-span-2 bg-[#0c0f0f] border border-[#282a2b] p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
            <div className="border-b border-[#282a2b] pb-4">
              <h2 className="font-headline text-xl text-[#f2ca50]">Upload Accessories & Luxury Items</h2>
              <p className="text-xs text-[#99907c] mt-1">
                Add new timepieces, cufflinks, leather goods, jewelry, rings, or bespoke accessories to your boutique store catalog.
              </p>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Category Selection */}
                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full bg-[#121414] border border-[#333535] rounded-xl px-4 py-2.5 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                  >
                    <option value="accessories">Accessories (Cufflinks, Winders, Clips, Eyewear)</option>
                    <option value="leather">Leather Goods (Cardholders, Luggage, Straps)</option>
                    <option value="jewelry">Fine Jewelry & Bracelets</option>
                    <option value="rings">Rings & Bands</option>
                    <option value="timepieces">Timepieces & Watches</option>
                  </select>
                </div>

                {/* Brand Name */}
                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">
                    Brand / Maison *
                  </label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. AURELIUS, VALERIANA, MAISON NOIR"
                    className="w-full bg-[#121414] border border-[#333535] rounded-xl px-4 py-2.5 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Item Name */}
                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">
                    Item Name *
                  </label>
                  <input
                    type="text"
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="e.g. Royale Diamond Cufflinks"
                    className="w-full bg-[#121414] border border-[#333535] rounded-xl px-4 py-2.5 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                    required
                  />
                </div>

                {/* Price ($ USD) */}
                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">
                    Price ($ USD) *
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    placeholder="1250"
                    className="w-full bg-[#121414] border border-[#333535] rounded-xl px-4 py-2.5 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">
                  Item Description & Craft Story
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Describe the artisan materials, finish, and heritage design details..."
                  className="w-full bg-[#121414] border border-[#333535] rounded-xl p-3 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                />
              </div>

              {/* Image URL & Quick Presets */}
              <div className="space-y-3">
                <label className="block text-[10px] font-label-caps text-[#99907c] uppercase">
                  Primary High-Res Image URL *
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-[#121414] border border-[#333535] rounded-xl px-4 py-2.5 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                  required
                />

                {/* Preset Image Selector */}
                <div>
                  <span className="text-[10px] font-label-caps text-[#d0c5af] block mb-2">
                    Quick Preset Luxury Accessory Photos:
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {PRESET_ACCESSORY_IMAGES.map((preset, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setImageUrl(preset.url);
                          setCategory(preset.category as any);
                          if (!itemName) setItemName(preset.name);
                          showToast(`Selected preset photo: ${preset.name}`);
                        }}
                        className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all p-1 bg-[#121414] group ${
                          imageUrl === preset.url ? 'border-[#f2ca50] scale-105' : 'border-[#333535] hover:border-[#f2ca50]/50'
                        }`}
                      >
                        <img src={preset.url} alt={preset.name} className="w-full h-12 object-cover rounded" />
                        <span className="text-[8px] text-[#99907c] block truncate mt-1 text-center group-hover:text-[#f2ca50]">
                          {preset.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="border-t border-[#282a2b] pt-4 space-y-3">
                <span className="font-label-caps text-xs text-[#f2ca50] uppercase font-bold block">
                  Artisan Specifications
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[9px] font-label-caps text-[#99907c] uppercase mb-1">
                      Craft / Movement
                    </label>
                    <input
                      type="text"
                      value={movement}
                      onChange={(e) => setMovement(e.target.value)}
                      placeholder="e.g. Hand-carved 18k Gold"
                      className="w-full bg-[#121414] border border-[#333535] rounded-lg px-3 py-2 text-xs text-[#e2e2e2]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-label-caps text-[#99907c] uppercase mb-1">
                      Dimensions / Size
                    </label>
                    <input
                      type="text"
                      value={diameter}
                      onChange={(e) => setDiameter(e.target.value)}
                      placeholder="e.g. 15mm x 15mm"
                      className="w-full bg-[#121414] border border-[#333535] rounded-lg px-3 py-2 text-xs text-[#e2e2e2]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-label-caps text-[#99907c] uppercase mb-1">
                      Materials Used
                    </label>
                    <input
                      type="text"
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                      placeholder="e.g. 18k Rose Gold & Diamond"
                      className="w-full bg-[#121414] border border-[#333535] rounded-lg px-3 py-2 text-xs text-[#e2e2e2]"
                    />
                  </div>
                </div>
              </div>

              {/* Collections Assignment Checklist */}
              {collections.length > 0 && (
                <div className="border-t border-[#282a2b] pt-4">
                  <span className="font-label-caps text-xs text-[#f2ca50] uppercase font-bold block mb-2">
                    Assign to Custom Collections
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {collections.map(col => {
                      const isSelected = selectedCollectionIds.includes(col.id);
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setSelectedCollectionIds(prev => prev.filter(id => id !== col.id));
                            } else {
                              setSelectedCollectionIds(prev => [...prev, col.id]);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-label-caps uppercase border transition-colors ${
                            isSelected
                              ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold'
                              : 'bg-[#121414] text-[#d0c5af] border-[#333535] hover:border-[#f2ca50]/50'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}{col.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-4 border-t border-[#282a2b] flex justify-end">
                <button
                  type="submit"
                  className="bg-[#d4af37] text-black font-label-caps text-xs font-bold px-8 py-3.5 rounded-xl uppercase tracking-wider hover:bg-[#e9c349] transition-all shadow-lg shadow-[#d4af37]/20 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-lg">publish</span>
                  <span>Publish Item to Catalog</span>
                </button>
              </div>
            </form>
          </div>

          {/* Live Preview Card */}
          <div className="space-y-6">
            <div className="bg-[#0c0f0f] border border-[#282a2b] p-6 rounded-2xl sticky top-24">
              <span className="text-[10px] font-label-caps text-[#f2ca50] uppercase tracking-widest font-bold block mb-4">
                LIVE STOREFRONT CARD PREVIEW
              </span>

              <div className="bg-[#121414] border border-[#282a2b] rounded-xl overflow-hidden shadow-2xl">
                <div className="relative h-56 overflow-hidden bg-[#080909]">
                  <img
                    src={imageUrl || PRESET_ACCESSORY_IMAGES[0].url}
                    alt={itemName || 'Preview'}
                    className="w-full h-full object-cover"
                  />
                  {badge && (
                    <span className="absolute top-3 left-3 bg-[#d4af37] text-black text-[9px] font-label-caps font-bold px-2 py-0.5 rounded">
                      {badge}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-black/60 text-[#f2ca50] text-[9px] font-label-caps px-2 py-0.5 rounded border border-[#f2ca50]/30 uppercase">
                    {category}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <span className="text-[10px] font-label-caps text-[#99907c] uppercase tracking-wider block">
                    {brand || 'AURELIUS'}
                  </span>
                  <h3 className="font-headline text-lg text-[#e2e2e2]">
                    {itemName || 'Item Name Sample'}
                  </h3>
                  <p className="text-xs text-[#99907c] line-clamp-2">
                    {description || 'Artisan handcrafted accessory with gold accents.'}
                  </p>

                  <div className="flex justify-between items-center pt-3 border-t border-[#282a2b]">
                    <span className="font-headline text-xl text-[#f2ca50] font-bold">
                      ${Number(price).toLocaleString()} USD
                    </span>
                    <span className="text-[10px] text-[#4caf50] font-label-caps uppercase">
                      ● {inStock ? 'IN STOCK' : 'OUT OF STOCK'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CUSTOM COLLECTIONS MANAGER */}
      {activeTab === 'collections' && (
        <div className="space-y-8">
          {/* Create New Collection Panel */}
          <div className="bg-[#0c0f0f] border border-[#282a2b] p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
            <div className="border-b border-[#282a2b] pb-4">
              <h2 className="font-headline text-xl text-[#f2ca50]">Create Custom Boutique Collections</h2>
              <p className="text-xs text-[#99907c] mt-1">
                Group timepieces, accessories, rings, and leather goods into bespoke theme collections (e.g. "Royal Obsidian Accessories", "High Society Cufflinks").
              </p>
            </div>

            <form onSubmit={handleCreateCollection} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">
                    Collection Name *
                  </label>
                  <input
                    type="text"
                    value={colName}
                    onChange={(e) => setColName(e.target.value)}
                    placeholder="e.g. Royal Obsidian Accessories"
                    className="w-full bg-[#121414] border border-[#333535] rounded-xl px-4 py-2.5 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">
                    Tagline / Subtitle
                  </label>
                  <input
                    type="text"
                    value={colTagline}
                    onChange={(e) => setColTagline(e.target.value)}
                    placeholder="e.g. Hand-finished 18k Gold & Leather Essentials"
                    className="w-full bg-[#121414] border border-[#333535] rounded-xl px-4 py-2.5 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">
                  Collection Banner Image URL
                </label>
                <input
                  type="url"
                  value={colBanner}
                  onChange={(e) => setColBanner(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-[#121414] border border-[#333535] rounded-xl px-4 py-2.5 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
                />
              </div>

              {/* Product Selection Checklist */}
              <div>
                <label className="block text-[10px] font-label-caps text-[#f2ca50] uppercase font-bold mb-2">
                  Select Items to Assign to this Collection ({colProductIds.length} Selected):
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-60 overflow-y-auto p-3 bg-[#080909] border border-[#282a2b] rounded-xl">
                  {products.map(prod => {
                    const isChecked = colProductIds.includes(prod.id);
                    return (
                      <div
                        key={prod.id}
                        onClick={() => {
                          if (isChecked) {
                            setColProductIds(prev => prev.filter(id => id !== prod.id));
                          } else {
                            setColProductIds(prev => [...prev, prod.id]);
                          }
                        }}
                        className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer border transition-colors ${
                          isChecked
                            ? 'bg-[#d4af37]/15 border-[#d4af37] text-[#e2e2e2]'
                            : 'bg-[#121414] border-[#333535] text-[#99907c] hover:border-[#f2ca50]/40'
                        }`}
                      >
                        <img src={prod.image} alt={prod.name} className="w-10 h-10 object-cover rounded" />
                        <div className="overflow-hidden flex-1">
                          <span className="font-headline text-xs block text-[#e2e2e2] truncate">{prod.name}</span>
                          <span className="text-[9px] font-label-caps uppercase text-[#f2ca50]">${prod.price.toLocaleString()} • {prod.category}</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="accent-[#d4af37]"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#d4af37] text-black font-label-caps text-xs font-bold px-6 py-3 rounded-xl uppercase hover:bg-[#e9c349] transition-all"
              >
                Create Custom Collection
              </button>
            </form>
          </div>

          {/* Existing Collections Cards Grid */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl text-[#e2e2e2]">Active Custom Collections ({collections.length})</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {collections.map(col => {
                const assignedProducts = products.filter(p => col.productIds.includes(p.id));

                return (
                  <div key={col.id} className="bg-[#0c0f0f] border border-[#282a2b] rounded-2xl overflow-hidden shadow-xl space-y-4 flex flex-col justify-between">
                    <div>
                      <div className="relative h-40 bg-[#080909]">
                        <img src={col.bannerImage} alt={col.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f0f] via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-[#d4af37] text-black text-[9px] font-label-caps font-bold px-2 py-0.5 rounded">
                          {assignedProducts.length} ITEMS
                        </span>
                      </div>

                      <div className="p-5 pt-0 space-y-3">
                        <h4 className="font-headline text-xl text-[#f2ca50]">{col.name}</h4>
                        <p className="text-xs text-[#99907c]">{col.tagline}</p>

                        {/* Items Thumbnails */}
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#282a2b]">
                          {assignedProducts.slice(0, 5).map(p => (
                            <img key={p.id} src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded border border-[#333535]" title={p.name} />
                          ))}
                          {assignedProducts.length > 5 && (
                            <span className="text-xs text-[#99907c] font-label-caps">+ {assignedProducts.length - 5} more</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0 flex justify-between items-center border-t border-[#282a2b] mt-auto">
                      <button
                        onClick={() => setEditingCollection(col)}
                        className="text-xs text-[#f2ca50] hover:underline font-label-caps uppercase flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-sm">edit</span>
                        <span>Edit Items</span>
                      </button>

                      <div className="flex items-center gap-3">
                        {onNavigateToView && (
                          <button
                            onClick={() => onNavigateToView('collections')}
                            className="bg-[#d4af37]/20 border border-[#d4af37] text-[#f2ca50] text-[10px] font-label-caps uppercase font-bold px-3 py-1.5 rounded hover:bg-[#d4af37] hover:text-black transition-colors"
                          >
                            View in Store
                          </button>
                        )}

                        <button
                          onClick={() => {
                            if (confirm(`Delete collection "${col.name}"?`)) {
                              onDeleteCollection(col.id);
                              showToast(`Deleted collection "${col.name}"`);
                            }
                          }}
                          className="text-red-400 hover:text-red-300 font-label-caps uppercase text-[10px]"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CATALOG INVENTORY */}
      {activeTab === 'inventory' && (
        <div className="bg-[#0c0f0f] border border-[#282a2b] rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#282a2b] pb-4">
            <div>
              <h2 className="font-headline text-xl text-[#e2e2e2]">Current Inventory & Accessories ({products.length})</h2>
              <p className="text-xs text-[#99907c]">Manage pricing, stock availability, and edit details across all items.</p>
            </div>

            {/* Inventory Search */}
            <div className="relative w-full sm:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#99907c]">search</span>
              <input 
                type="text"
                value={inventorySearch}
                onChange={(e) => setInventorySearch(e.target.value)}
                placeholder="Search inventory..."
                className="w-full bg-[#121414] border border-[#333535] rounded-xl pl-9 pr-3 py-2 text-xs text-[#e2e2e2] focus:border-[#f2ca50] focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#282a2b] text-[10px] font-label-caps uppercase text-[#99907c]">
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Ref Code</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#282a2b] text-xs">
                {filteredInventoryProducts.map(prod => (
                  <tr key={prod.id} className="hover:bg-[#121414] transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={prod.image} alt={prod.name} className="w-12 h-12 object-cover rounded border border-[#333535]" />
                        <div>
                          <span className="font-headline text-sm text-[#e2e2e2] block">{prod.name}</span>
                          <span className="text-[10px] text-[#f2ca50] font-label-caps uppercase">{prod.brand}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-[#d0c5af] uppercase text-[10px] font-label-caps">
                      {prod.category}
                    </td>

                    <td className="py-3 px-4 font-mono text-[11px] text-[#99907c]">
                      {prod.refCode || 'N/A'}
                    </td>

                    <td className="py-3 px-4 font-headline text-sm text-[#f2ca50] font-bold">
                      ${prod.price.toLocaleString()}
                    </td>

                    <td className="py-3 px-4">
                      <button
                        onClick={() => {
                          onUpdateProduct({ ...prod, inStock: !prod.inStock });
                          showToast(`Updated stock status for ${prod.name}`);
                        }}
                        className={`px-2.5 py-1 rounded text-[10px] font-label-caps uppercase font-bold transition-colors ${
                          prod.inStock ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30' : 'bg-red-500/20 text-red-300 hover:bg-red-500/30'
                        }`}
                      >
                        {prod.inStock ? 'In Stock' : 'Out of Stock'}
                      </button>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setEditingProduct(prod)}
                          className="text-[#f2ca50] hover:underline text-xs font-label-caps uppercase flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-sm">edit</span>
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => {
                            if (confirm(`Remove "${prod.name}" from store catalog?`)) {
                              onDeleteProduct(prod.id);
                              showToast(`Removed "${prod.name}"`);
                            }
                          }}
                          className="text-red-400 hover:text-red-300 text-xs font-label-caps uppercase"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: CUSTOMER ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="bg-[#0c0f0f] border border-[#282a2b] rounded-2xl p-6 shadow-xl space-y-6">
          <div className="border-b border-[#282a2b] pb-4">
            <h2 className="font-headline text-xl text-[#e2e2e2]">Customer Orders & White Glove Dispatch</h2>
            <p className="text-xs text-[#99907c]">Update delivery status, courier tracking, and vault status for client acquisitions.</p>
          </div>

          <div className="space-y-4">
            {orders.map(ord => (
              <div key={ord.orderNumber} className="bg-[#121414] border border-[#282a2b] p-5 rounded-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#282a2b] pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-headline text-lg text-[#f2ca50]">{ord.orderNumber}</h4>
                      <span className="text-[10px] font-label-caps text-[#d0c5af] bg-[#282a2b] px-2 py-0.5 rounded">
                        {ord.createdAt || 'Recent Order'}
                      </span>
                    </div>
                    <p className="text-xs text-[#99907c] mt-0.5">
                      Client: <span className="text-[#e2e2e2] font-semibold">{ord.customer.fullName}</span> ({ord.customer.email}) • Total: <span className="text-[#f2ca50] font-bold">${ord.pricing.total.toLocaleString()}</span>
                    </p>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#99907c] font-label-caps uppercase">Update Status:</span>
                    <select
                      value={ord.status}
                      onChange={(e) => {
                        onUpdateOrderStatus(ord.orderNumber, e.target.value as OrderStatus);
                        showToast(`Updated order ${ord.orderNumber} to "${e.target.value}"`);
                      }}
                      className="bg-[#080909] border border-[#d4af37]/40 text-[#f2ca50] font-label-caps uppercase text-xs rounded-lg px-3 py-2 focus:outline-none"
                    >
                      <option value="Order Placed">Order Placed</option>
                      <option value="Processing">Processing / Artisan QC</option>
                      <option value="White Glove Dispatched">White Glove Dispatched</option>
                      <option value="In Transit">In Transit</option>
                      <option value="Delivered">Delivered</option>
                      <option value="In Vault Storage">In Vault Storage</option>
                    </select>
                  </div>
                </div>

                {/* Tracking Code input */}
                <div className="flex items-center justify-between gap-4 bg-[#080909] p-3 rounded-lg border border-[#333535]">
                  <div className="flex items-center gap-2 text-xs text-[#d0c5af]">
                    <span className="material-symbols-outlined text-sm text-[#f2ca50]">local_shipping</span>
                    <span>Tracking Number: <span className="font-mono text-[#f2ca50]">{ord.trackingNumber || 'Unassigned'}</span></span>
                  </div>

                  <button 
                    onClick={() => {
                      const newCode = prompt("Enter White Glove Transport Tracking Code:", ord.trackingNumber || 'WG-GLOBAL-' + Math.floor(100000 + Math.random() * 900000));
                      if (newCode) {
                        onUpdateOrderStatus(ord.orderNumber, ord.status, newCode);
                        showToast(`Assigned tracking code ${newCode} to ${ord.orderNumber}`);
                      }
                    }}
                    className="text-[10px] font-label-caps uppercase text-[#f2ca50] hover:underline"
                  >
                    Edit Tracking Code
                  </button>
                </div>

                {/* Items in Order */}
                <div className="space-y-2">
                  <span className="text-[10px] font-label-caps uppercase text-[#99907c]">Purchased Items ({ord.items.length}):</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ord.items.map(i => (
                      <div key={i.id} className="flex items-center gap-3 bg-[#080909] p-2.5 rounded-lg border border-[#333535]">
                        <img src={i.product.image} alt={i.product.name} className="w-10 h-10 object-cover rounded" />
                        <div className="overflow-hidden">
                          <span className="text-xs text-[#e2e2e2] font-semibold block truncate">{i.product.name}</span>
                          <span className="text-[10px] text-[#f2ca50] font-label-caps uppercase">Qty: {i.quantity} • ${i.totalPrice.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0c0f0f] border border-[#d4af37]/40 rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-[#282a2b] pb-4">
              <h3 className="font-headline text-xl text-[#f2ca50]">Edit Product: {editingProduct.name}</h3>
              <button onClick={() => setEditingProduct(null)} className="text-[#99907c] hover:text-[#e2e2e2]">✕</button>
            </div>

            <form onSubmit={handleSaveProductEdit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Item Name</label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Brand</label>
                  <input
                    type="text"
                    value={editingProduct.brand}
                    onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })}
                    className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Price ($ USD)</label>
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Category</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e: any) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                  >
                    <option value="accessories">accessories</option>
                    <option value="leather">leather</option>
                    <option value="jewelry">jewelry</option>
                    <option value="rings">rings</option>
                    <option value="timepieces">timepieces</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Stock Status</label>
                  <button
                    type="button"
                    onClick={() => setEditingProduct({ ...editingProduct, inStock: !editingProduct.inStock })}
                    className={`w-full py-2.5 rounded text-xs font-label-caps font-bold ${
                      editingProduct.inStock ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                    }`}
                  >
                    {editingProduct.inStock ? 'In Stock' : 'Out of Stock'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Image URL</label>
                <input
                  type="url"
                  value={editingProduct.image}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Description</label>
                <textarea
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  rows={3}
                  className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#282a2b]">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 bg-[#282a2b] text-[#d0c5af] rounded-lg font-label-caps uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#d4af37] text-black font-bold rounded-lg font-label-caps uppercase hover:bg-[#e9c349]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT COLLECTION MODAL */}
      {editingCollection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0c0f0f] border border-[#d4af37]/40 rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-[#282a2b] pb-4">
              <h3 className="font-headline text-xl text-[#f2ca50]">Edit Collection: {editingCollection.name}</h3>
              <button onClick={() => setEditingCollection(null)} className="text-[#99907c] hover:text-[#e2e2e2]">✕</button>
            </div>

            <form onSubmit={handleSaveCollectionEdit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Collection Name</label>
                <input
                  type="text"
                  value={editingCollection.name}
                  onChange={(e) => setEditingCollection({ ...editingCollection, name: e.target.value })}
                  className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Tagline</label>
                <input
                  type="text"
                  value={editingCollection.tagline}
                  onChange={(e) => setEditingCollection({ ...editingCollection, tagline: e.target.value })}
                  className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-label-caps text-[#99907c] uppercase mb-1">Banner Image URL</label>
                <input
                  type="url"
                  value={editingCollection.bannerImage}
                  onChange={(e) => setEditingCollection({ ...editingCollection, bannerImage: e.target.value })}
                  className="w-full bg-[#121414] border border-[#333535] rounded-lg p-2.5 text-[#e2e2e2]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-label-caps text-[#f2ca50] uppercase font-bold mb-2">Assigned Products ({editingCollection.productIds.length}):</label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-2 bg-[#080909] rounded-lg border border-[#333535]">
                  {products.map(prod => {
                    const isChecked = editingCollection.productIds.includes(prod.id);
                    return (
                      <div
                        key={prod.id}
                        onClick={() => {
                          const updatedIds = isChecked
                            ? editingCollection.productIds.filter(id => id !== prod.id)
                            : [...editingCollection.productIds, prod.id];
                          setEditingCollection({ ...editingCollection, productIds: updatedIds });
                        }}
                        className={`p-2 rounded border cursor-pointer flex items-center justify-between ${
                          isChecked ? 'border-[#d4af37] bg-[#d4af37]/20 text-[#e2e2e2]' : 'border-[#333535] text-[#99907c]'
                        }`}
                      >
                        <span className="truncate">{prod.name}</span>
                        <input type="checkbox" checked={isChecked} onChange={() => {}} className="accent-[#d4af37]" />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#282a2b]">
                <button
                  type="button"
                  onClick={() => setEditingCollection(null)}
                  className="px-4 py-2 bg-[#282a2b] text-[#d0c5af] rounded-lg font-label-caps uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#d4af37] text-black font-bold rounded-lg font-label-caps uppercase hover:bg-[#e9c349]"
                >
                  Save Collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
