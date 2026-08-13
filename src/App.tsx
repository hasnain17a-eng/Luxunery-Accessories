import React, { useState } from 'react';
import { 
  ViewMode, 
  Product, 
  CartItem, 
  CustomizerConfig, 
  OrderDetails,
  CustomCollection,
  OrderStatus
} from './types';
import { PRODUCTS } from './data/products';
import { REVIEWS, COMMUNITY_STYLES } from './data/reviews';
import { INITIAL_COLLECTIONS, INITIAL_ORDERS } from './data/initialData';

import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { FilterDrawer } from './components/FilterDrawer';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { Footer } from './components/Footer';

import { HomeView } from './views/HomeView';
import { CollectionsView } from './views/CollectionsView';
import { CustomizerView } from './views/CustomizerView';
import { ProductDetailView } from './views/ProductDetailView';
import { LoungeView } from './views/LoungeView';
import { BespokeView } from './views/BespokeView';
import { BagView } from './views/BagView';
import { CheckoutView } from './views/CheckoutView';
import { ConfirmationView } from './views/ConfirmationView';
import { ConciergeView } from './views/ConciergeView';
import { WishlistView } from './views/WishlistView';
import { AdminView } from './views/AdminView';

export function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['obsidian-chronograph-iv', 'aura-gold-ring']);
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [bespokeTab, setBespokeTab] = useState<'quote' | 'viewing'>('quote');
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);

  // Core App State: Products, Collections, Orders
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);
  const [filteredProductsList, setFilteredProductsList] = useState<Product[]>(PRODUCTS);
  const [customCollectionsList, setCustomCollectionsList] = useState<CustomCollection[]>(INITIAL_COLLECTIONS);
  const [ordersList, setOrdersList] = useState<OrderDetails[]>(INITIAL_ORDERS);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(PRODUCTS[0]);

  // Wishlist toggle
  const handleToggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Add standard product or customizer product to bag
  const handleAddToCart = (product: Product, config?: CustomizerConfig) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && JSON.stringify(item.config) === JSON.stringify(config));
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        updated[existingIndex].totalPrice = updated[existingIndex].quantity * product.price;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: 'cart-' + Date.now() + Math.random().toString(36).substr(2, 4),
            product,
            quantity: 1,
            config,
            totalPrice: product.price
          }
        ];
      }
    });
    setCurrentView('bag');
  };

  // Cart actions
  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.id === cartItemId) {
        return {
          ...item,
          quantity: newQty,
          totalPrice: newQty * item.product.price
        };
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  // Product Selection
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProductByName = (name: string) => {
    const found = productsList.find(p => p.name.toLowerCase().includes(name.toLowerCase()));
    if (found) {
      handleSelectProduct(found);
    } else {
      setCurrentView('collections');
    }
  };

  // Filter handler
  const handleApplyFilters = (filters: { material: string; priceRange: [number, number]; category: string }) => {
    let result = productsList;

    if (filters.category && filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }

    if (filters.material && filters.material !== 'All') {
      result = result.filter(p => 
        p.specs?.material.toLowerCase().includes(filters.material.toLowerCase()) ||
        p.description.toLowerCase().includes(filters.material.toLowerCase())
      );
    }

    result = result.filter(p => p.price <= filters.priceRange[1]);

    setFilteredProductsList(result);
    setCurrentView('collections');
  };

  // Admin Actions
  const handleAddProduct = (newProduct: Product) => {
    setProductsList(prev => [newProduct, ...prev]);
    setFilteredProductsList(prev => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProductsList(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setFilteredProductsList(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (productId: string) => {
    setProductsList(prev => prev.filter(p => p.id !== productId));
    setFilteredProductsList(prev => prev.filter(p => p.id !== productId));
  };

  const handleAddCollection = (newCol: CustomCollection) => {
    setCustomCollectionsList(prev => [newCol, ...prev]);
  };

  const handleUpdateCollection = (updatedCol: CustomCollection) => {
    setCustomCollectionsList(prev => prev.map(c => c.id === updatedCol.id ? updatedCol : c));
  };

  const handleDeleteCollection = (colId: string) => {
    setCustomCollectionsList(prev => prev.filter(c => c.id !== colId));
  };

  const handleUpdateOrderStatus = (orderNumber: string, status: OrderStatus, trackingNumber?: string) => {
    setOrdersList(prev => prev.map(o => {
      if (o.orderNumber === orderNumber) {
        return {
          ...o,
          status,
          trackingNumber: trackingNumber || o.trackingNumber
        };
      }
      return o;
    }));
  };

  // Order Completion Handler
  const handleCompleteOrder = (details: OrderDetails) => {
    const finalOrder: OrderDetails = {
      ...details,
      status: 'Order Placed',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      trackingNumber: 'WG-GLOBAL-' + Math.floor(100000 + Math.random() * 900000)
    };

    setOrderDetails(finalOrder);
    setOrdersList(prev => [finalOrder, ...prev]);
    setCart([]);
    setCurrentView('confirmation');
  };

  // Navigation Helper
  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#121414] text-[#e2e2e2] flex flex-col font-sans selection:bg-[#d4af37]/30 selection:text-[#f2ca50]">
      {/* Global Header */}
      {currentView !== 'customizer' && (
        <Header 
          currentView={currentView}
          onNavigate={handleNavigate}
          cartCount={totalCartCount}
          wishlistCount={wishlist.length}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      )}

      {/* Main View Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView 
            products={productsList}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {currentView === 'collections' && (
          <CollectionsView 
            products={filteredProductsList}
            onSelectProduct={handleSelectProduct}
            onOpenFilter={() => setIsFilterOpen(true)}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {currentView === 'product_detail' && selectedProduct && (
          <ProductDetailView 
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onNavigateToBespoke={(tab) => {
              setBespokeTab(tab);
              handleNavigate('bespoke');
            }}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {currentView === 'customizer' && (
          <CustomizerView 
            onAddToCart={handleAddToCart}
            onNavigateBack={() => handleNavigate('collections')}
          />
        )}

        {currentView === 'lounge' && (
          <LoungeView 
            reviews={REVIEWS}
            communityStyles={COMMUNITY_STYLES}
            onSelectProductByName={handleSelectProductByName}
          />
        )}

        {currentView === 'bespoke' && (
          <BespokeView 
            initialTab={bespokeTab}
          />
        )}

        {currentView === 'bag' && (
          <BagView 
            items={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromCart}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'checkout_shipping' && (
          <CheckoutView 
            items={cart}
            currentStep="shipping"
            onNavigateStep={(step) => {
              if (step === 'payment') setCurrentView('checkout_payment');
              else setCurrentView('checkout_shipping');
            }}
            onCompleteOrder={handleCompleteOrder}
            onNavigateBackToBag={() => setCurrentView('bag')}
          />
        )}

        {currentView === 'checkout_payment' && (
          <CheckoutView 
            items={cart}
            currentStep="payment"
            onNavigateStep={(step) => {
              if (step === 'payment') setCurrentView('checkout_payment');
              else setCurrentView('checkout_shipping');
            }}
            onCompleteOrder={handleCompleteOrder}
            onNavigateBackToBag={() => setCurrentView('bag')}
          />
        )}

        {currentView === 'confirmation' && orderDetails && (
          <ConfirmationView 
            orderDetails={orderDetails}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {currentView === 'concierge' && (
          <ConciergeView 
            onNavigateToBespoke={() => {
              setBespokeTab('viewing');
              handleNavigate('bespoke');
            }}
            orders={ordersList}
            onSelectProduct={handleSelectProduct}
            onNavigateToBag={() => handleNavigate('bag')}
            onNavigateToAdmin={() => handleNavigate('admin')}
          />
        )}

        {currentView === 'wishlist' && (
          <WishlistView 
            products={productsList}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'admin' && (
          <AdminView 
            products={productsList}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            collections={customCollectionsList}
            onAddCollection={handleAddCollection}
            onUpdateCollection={handleUpdateCollection}
            onDeleteCollection={handleDeleteCollection}
            orders={ordersList}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onNavigateToView={handleNavigate}
          />
        )}
      </main>

      {/* Global Footer (Hidden in Customizer & Checkout) */}
      {currentView !== 'customizer' && 
       currentView !== 'checkout_shipping' && 
       currentView !== 'checkout_payment' && (
        <Footer onNavigate={handleNavigate} />
      )}

      {/* Mobile Bottom Navigation */}
      <MobileNav 
        currentView={currentView}
        onNavigate={handleNavigate}
        wishlistCount={wishlist.length}
      />

      {/* Mobile Sidebar Menu Drawer */}
      <MobileMenuDrawer 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        currentView={currentView}
        onNavigate={handleNavigate}
      />

      {/* Filter Modal Drawer */}
      <FilterDrawer 
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
      />
    </div>
  );
}

export default App;
