export type ViewMode = 
  | 'home' 
  | 'collections' 
  | 'product_detail' 
  | 'customizer' 
  | 'lounge' 
  | 'bespoke' 
  | 'bag' 
  | 'checkout_shipping'
  | 'checkout_payment'
  | 'confirmation' 
  | 'concierge'
  | 'wishlist'
  | 'admin';

export interface ProductSpecs {
  movement: string;
  diameter: string;
  material: string;
  waterResistance?: string;
  powerReserve?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'timepieces' | 'jewelry' | 'rings' | 'accessories' | 'leather';
  price: number;
  rating: number;
  reviewCount?: number;
  image: string;
  secondaryImage?: string;
  description: string;
  refCode?: string;
  inStock: boolean;
  specs?: ProductSpecs;
  isFeatured?: boolean;
  isBentoLarge?: boolean;
  badge?: string;
  collectionIds?: string[];
}

export interface CustomCollection {
  id: string;
  name: string;
  tagline: string;
  description: string;
  bannerImage: string;
  productIds: string[];
  category?: string;
  isFeatured?: boolean;
  createdAt?: string;
}

export interface CustomizerConfig {
  caseMaterial: 'Rose Gold' | 'Platinum' | 'Carbon';
  dialColor: 'Obsidian Black' | 'Midnight Blue' | 'Silver Guilloché';
  strap: 'Black Alligator Leather' | 'Brown Calfskin' | 'Rose Gold Bracelet';
  priceDelta: number;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  config?: CustomizerConfig;
  totalPrice: number;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  isVerified: boolean;
  rating: number;
  title: string;
  text: string;
  productTitle: string;
  helpfulCount: number;
  type: 'unboxing' | 'photo' | 'text';
  date: string;
  mediaUrl?: string;
}

export interface CommunityStyle {
  id: string;
  title: string;
  image: string;
  alt: string;
  author: string;
  productName: string;
}

export type OrderStatus = 'Order Placed' | 'Processing' | 'White Glove Dispatched' | 'In Transit' | 'Delivered' | 'In Vault Storage';

export interface OrderDetails {
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  shippingMethod: 'white_glove' | 'express';
  shippingCost: number;
  total: number;
  customer: {
    email: string;
    phone: string;
    fullName: string;
    address: string;
    city: string;
    zip: string;
    country: string;
  };
  estDelivery: string;
  status: OrderStatus;
  createdAt?: string;
  trackingNumber?: string;
}
