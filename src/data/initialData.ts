import { CustomCollection, OrderDetails } from '../types';
import { PRODUCTS } from './products';

export const INITIAL_COLLECTIONS: CustomCollection[] = [
  {
    id: 'obsidian-signature',
    name: 'Obsidian Signature Series',
    tagline: 'Dark obsidian dials, brushed 18k gold accents, and deep volcanic aesthetics.',
    description: 'Our premier collection featuring precision-crafted horological marvels and accessories inspired by raw volcanic obsidian stone.',
    bannerImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCleLNXOd0JTbmaUdz0MzXCC0JCaoBopccD13o5jLhl4Cvz2zyeT6FCwzN80rHDp6ONRrqK07aLnl1iTnuk4dvcFRUTAF62yGZHXclEA71T73HNYsdDgb3mUHKX-HFUkmLnwLVLe-bvQW_kkYPPCwvcRiLccZgOiApxfY8dlaa3w9c0bhgge9QEeXfcxcm09r5L9OYoqzQJeO-NxHC6Q-Lu4Wt2vd1lsBbjbMB4veUXUJvYhH3IRNCy',
    productIds: ['obsidian-chronograph-iv', 'obsidian-chrono', 'obsidian-vertex'],
    isFeatured: true,
    createdAt: '2026-08-01'
  },
  {
    id: 'artisan-accessories',
    name: 'Artisan Accessories & Winders',
    tagline: 'Handcrafted 18k cufflinks, solid gold money clips, and leather cardholders.',
    description: 'Elevate everyday refinement with solid gold accoutrements, cufflinks, and tailored leather accessories created in limited batches.',
    bannerImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeHBiY9CuuJKB_Bklm3Ai6WnTGs5g75mCJvaP2QJZrvKzim6BwMJVa5_GDKDgQlHxhpg8kSTj9-G6GQnf16Tae4K2ro6w01xZa8ZlycVfUgrpEKQmrq-eQutc90zEKTPf5FfebGAHHw4y5JGwEChMEmzg3UCW-mKj--jIidbxUT14bOIN0uZn17mPEIANzACCeoO3PdM3U8CsN0Xm4HXMBsd2zIce0B99eH7qkx0jpTE0QB76X0R3j',
    productIds: ['geometria-cufflinks', 'heritage-cufflinks', 'aura-gold-clip', 'vanguard-bifold-cardholder'],
    isFeatured: true,
    createdAt: '2026-08-05'
  },
  {
    id: 'high-jewelry',
    name: 'High Jewelry & Diamond Masterpieces',
    tagline: 'Geometric diamond tennis bracelets, star pendants, and solid gold bands.',
    description: 'Dazzling VVS diamond and 18k gold creations forged by master jewelers in Geneva and Milan.',
    bannerImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdhfEX-RxALQgdlbXm5h5Qs62jnnyY3N4332ynrI_nngP44sKLb5jOjpJLq8UzJSYfx6wjnp_1LvuGVi78liue4JDb1BhPKIxQhd-Qf7pfUAGXgMdDnT1wchHDs1Tz58wAtuyIgrBpkHaMPVBme5RUQEtj8r2CMqP_5fCGc4wFwuqrHHoX_QdQLMqPuc717ztnjDQwPGMOqB_JHWxV4HE45PMRk11zzj3sdSTykRYqyDHsM6EhGv4f',
    productIds: ['eclipse-tennis-bracelet', 'aura-gold-ring', 'stellar-pendant'],
    isFeatured: true,
    createdAt: '2026-08-10'
  }
];

export const INITIAL_ORDERS: OrderDetails[] = [
  {
    orderNumber: 'LX-89211-VIP',
    items: [
      {
        id: 'sample-cart-1',
        product: PRODUCTS[0], // Obsidian Chronograph Series IV
        quantity: 1,
        totalPrice: 4250
      },
      {
        id: 'sample-cart-2',
        product: PRODUCTS[3], // Geometria Cufflinks
        quantity: 1,
        totalPrice: 890
      }
    ],
    subtotal: 5140,
    shippingMethod: 'white_glove',
    shippingCost: 0,
    total: 5140,
    customer: {
      email: 'julian.vane@luxunery.vault',
      phone: '+1 (555) 019-2834',
      fullName: 'Julian Vane',
      address: '740 Park Avenue, Penthouse B',
      city: 'New York',
      zip: '10021',
      country: 'United States'
    },
    estDelivery: 'August 16, 2026',
    status: 'White Glove Dispatched',
    createdAt: 'August 11, 2026',
    trackingNumber: 'WG-GLOBAL-998124'
  },
  {
    orderNumber: 'LX-77034-VIP',
    items: [
      {
        id: 'sample-cart-3',
        product: PRODUCTS[2], // Vanguard Bifold Cardholder
        quantity: 1,
        totalPrice: 450
      }
    ],
    subtotal: 450,
    shippingMethod: 'white_glove',
    shippingCost: 0,
    total: 450,
    customer: {
      email: 'julian.vane@luxunery.vault',
      phone: '+1 (555) 019-2834',
      fullName: 'Julian Vane',
      address: '740 Park Avenue, Penthouse B',
      city: 'New York',
      zip: '10021',
      country: 'United States'
    },
    estDelivery: 'May 27, 2026',
    status: 'Delivered',
    createdAt: 'May 24, 2026',
    trackingNumber: 'WG-GLOBAL-442109'
  }
];
