import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'obsidian-chronograph-iv',
    name: 'Obsidian Chronograph Series IV',
    brand: 'AURELIUS',
    category: 'timepieces',
    price: 4250,
    rating: 4.9,
    reviewCount: 38,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCleLNXOd0JTbmaUdz0MzXCC0JCaoBopccD13o5jLhl4Cvz2zyeT6FCwzN80rHDp6ONRrqK07aLnl1iTnuk4dvcFRUTAF62yGZHXclEA71T73HNYsdDgb3mUHKX-HFUkmLnwLVLe-bvQW_kkYPPCwvcRiLccZgOiApxfY8dlaa3w9c0bhgge9QEeXfcxcm09r5L9OYoqzQJeO-NxHC6Q-Lu4Wt2vd1lsBbjbMB4veUXUJvYhH3IRNCy',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtLWu-ZoIDCrWpoELj_59I01moUAqyiEltbcx95NZubXjuFqfynNFeuqZtRnwAkRG-j8St4rIb-l3YcFkQyR1R4G6E86sirFbCVr55UJcicVcnUDErUSCRcLJ5tnrIpZBesPKKIZt4x24hVArss1Za5XQMRWImM2yQXM3ph_JxvjYF5BaXsweMpMcj6bJEqEtNz1pyKiPML1PvhemCp9ARnKdzYl3A97vU45oXYk5PYlproaMwNBM2',
    description: 'A macro shot of a sophisticated luxury watch with a brushed gold bezel and deep obsidian black dial. Precision engineered with Swiss automatic movement.',
    refCode: 'LX-425-AUR',
    inStock: true,
    specs: {
      movement: 'Automatic Caliber V-9',
      diameter: '42mm',
      material: '18k Brushed Gold & Obsidian Slate',
      waterResistance: '100m / 10 ATM',
      powerReserve: '42 hours'
    },
    isFeatured: true
  },
  {
    id: 'eclipse-tennis-bracelet',
    name: 'Eclipse Tennis Bracelet',
    brand: 'VALERIANA',
    category: 'jewelry',
    price: 12800,
    rating: 5.0,
    reviewCount: 24,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdhfEX-RxALQgdlbXm5h5Qs62jnnyY3N4332ynrI_nngP44sKLb5jOjpJLq8UzJSYfx6wjnp_1LvuGVi78liue4JDb1BhPKIxQhd-Qf7pfUAGXgMdDnT1wchHDs1Tz58wAtuyIgrBpkHaMPVBme5RUQEtj8r2CMqP_5fCGc4wFwuqrHHoX_QdQLMqPuc717ztnjDQwPGMOqB_JHWxV4HE45PMRk11zzj3sdSTykRYqyDHsM6EhGv4f',
    description: 'A delicate, elegant gold tennis bracelet featuring geometric diamond-set links draped over volcanic obsidian rock.',
    refCode: 'LX-800-VAL',
    inStock: true,
    specs: {
      movement: 'N/A Handcrafted',
      diameter: '18cm length',
      material: '18k Yellow Gold & VVS Diamonds',
      powerReserve: 'Lifetime Warranty'
    },
    isBentoLarge: true
  },
  {
    id: 'vanguard-bifold-cardholder',
    name: 'Vanguard Bifold Cardholder',
    brand: 'MAISON NOIR',
    category: 'leather',
    price: 450,
    rating: 4.7,
    reviewCount: 52,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7d1Mu6SoTf7FDg5sRd2g_jt4ifYxThN3wkIft2x0EatuiLNrtCH9MpDD5abJ32e5hUQolYf6OlwHB8Jg43jJhT5IPLgRwkkoVZaqp8WebabH60k-jlyFkccRUZ7tXAt1cAhV0lOINvfbZI4naazfYlTMJ2Riau7F4LPb2LYjlRTkhT5UgX6zKyzO_4N8yUnA2lQaQGM8b17fmH37aAkhluQiZi292MgSK9kCpJ8aZLl0IVL8ulk5f',
    description: 'A minimalist black calfskin leather wallet with a subtle 18k solid gold brand emblem in the corner, laid on pristine dark glass.',
    refCode: 'LX-450-MN',
    inStock: true,
    specs: {
      movement: 'N/A',
      diameter: '10.5cm x 8cm',
      material: 'Full-Grain Calfskin & 18k Gold Emblem'
    }
  },
  {
    id: 'geometria-cufflinks',
    name: 'Geometria Cufflinks',
    brand: 'AURELIUS',
    category: 'accessories',
    price: 890,
    rating: 4.8,
    reviewCount: 19,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeHBiY9CuuJKB_Bklm3Ai6WnTGs5g75mCJvaP2QJZrvKzim6BwMJVa5_GDKDgQlHxhpg8kSTj9-G6GQnf16Tae4K2ro6w01xZa8ZlycVfUgrpEKQmrq-eQutc90zEKTPf5FfebGAHHw4y5JGwEChMEmzg3UCW-mKj--jIidbxUT14bOIN0uZn17mPEIANzACCeoO3PdM3U8CsN0Xm4HXMBsd2zIce0B99eH7qkx0jpTE0QB76X0R3j',
    description: 'Geometric brushed gold cufflinks featuring a single inset black diamond, presented in a matte black velvet-lined box.',
    refCode: 'LX-890-CUF',
    inStock: true,
    specs: {
      movement: 'N/A',
      diameter: '14mm x 14mm',
      material: '18k Brushed Gold & Black Diamond'
    }
  },
  {
    id: 'aura-gold-ring',
    name: 'Aura Gold Ring',
    brand: 'VALERIANA',
    category: 'rings',
    price: 1200,
    rating: 4.9,
    reviewCount: 41,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ01ybpg1EH7MwlhHM_vO0GBiddb4YoBKJ3a_o9O8KpjRcFByzDk5a9qHq1RB-Kr-PIZE4u_1Rc06jniYEnc7G-_ByFWUFgnokmEBqqpResv0qJRO7NFygn0qT4cQ0t8j0xVN_IimVEDSqBQK_kNX7SpFaqqxRQ2wNeGoo62YtdwNtgtYLpxPe8yLgauQFqHG0evGagMGsGWLwLTivlTCz5b6zb_0mGuSQLcQJlN45FrRzQSg5tjU1',
    description: 'Sleek, minimalist 18k solid gold band resting on textured black slate with a subtle ambient glow.',
    refCode: 'LX-1200-RNG',
    inStock: true,
    specs: {
      movement: 'N/A',
      diameter: 'Comfort Fit 6mm width',
      material: '18k Solid Yellow Gold'
    }
  },
  {
    id: 'obsidian-chrono',
    name: 'Obsidian Chrono',
    brand: 'AURELIUS',
    category: 'timepieces',
    price: 4500,
    rating: 4.9,
    reviewCount: 63,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMxMq8yCbumTFMS777cZ-u_iQdVv5q6H2fu7OsKYXjd-l8Pe9hbv6m-elmKNY_gO53-e7O51dhMFYY9Z6fhEPDPu6QZHN7yoGtkjOr5TwHngCchSC8h2kjPZiID2tsoITSFs_rOpahnkmjDFlv7r3sc85BSxnbqrszkPmPbac5X4nXo37XFSwanMfD-PDnkDZ44sybCgh6oLnLbYTYANVHErhTpiYfmNmUTfnpVMYJq-QLxfp0agOh',
    description: 'Slim-profile luxury time piece with black alligator leather strap and minimalist gold dial on polished obsidian glass.',
    refCode: 'LX-4500-CHR',
    inStock: true,
    specs: {
      movement: 'Ultra-thin Quartz Caliber',
      diameter: '40mm',
      material: 'Black Ceramic & 18k Gold'
    }
  },
  {
    id: 'stellar-pendant',
    name: 'Stellar Pendant',
    brand: 'VALERIANA',
    category: 'jewelry',
    price: 3800,
    rating: 4.8,
    reviewCount: 29,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnkR9D9YJTmDch73Syc8pWmJ8hqberzFIlYiD-7YWwdzsKn1xtETCmr04mSdMuXRwdC5D5difktm_6_-YeLwDVZTgQZJtVgY0d8jhmoqtsmAPlqabyYsiHX1SnjKxeq2CmIOTj6NFssyywrmsKI1JArYmCLVXeEYtRMSv5I9tF5wN30dzqOYg8Q817iG07iTQ9_Ux3aKlltTMXZf-HXa4MVuLJYWW72mLsl_x3d3Mmh2luAPUKqxv8',
    description: 'A pear-cut diamond pendant necklace draped over dark grey velvet with luminous light reflection.',
    refCode: 'LX-3800-STE',
    inStock: true,
    specs: {
      movement: 'N/A',
      diameter: '45cm adjustable chain',
      material: '1.5 Carat Pear Diamond & Platinum Chain'
    }
  },
  {
    id: 'heritage-cufflinks',
    name: 'Heritage Cufflinks',
    brand: 'AURELIUS',
    category: 'accessories',
    price: 850,
    rating: 4.8,
    reviewCount: 15,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdYU-3RLWhGfna_T_baYKpZNvR6PgJUGw7BfIkaMhwNbc4FALPpGN860OdNUQKz625mlt9dSYr0QELmawUJsJAD6yjzw-vfSSXC9Tqdgw-KuWCWoJvmgE6RLLDu7o_vXVKfRFc11_JCOest8zvxiwdOJr5a7HOJLQFw6HuhTgCCmProY_tqbfUPkghVUbZJC5YpwmQzQktW3RhD0CvyRulcjzEhpDxXYg_5Cnv6bG4EFT_xMzoJlKK',
    description: 'Intricate geometric knot cufflinks crafted from brushed 18k solid gold presented in a luxury matte box.',
    refCode: 'LX-850-HER',
    inStock: true,
    specs: {
      movement: 'N/A',
      diameter: '15mm',
      material: '18k Brushed Gold'
    }
  },
  {
    id: 'obsidian-vertex',
    name: 'The Obsidian Vertex',
    brand: 'CHRONOGRAPH COLLECTION',
    category: 'timepieces',
    price: 14500,
    rating: 4.9,
    reviewCount: 12,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCY9XzlNhMYgpdtcsnim5gxJF7di18D3Yfm_4CJ_80IfTTt_El5EoeOLu-xuWRzERQDioGC4L7DO8jpyw38L777Hl0ntaVgo59WCb-2dn6VKSyOMFRjKljuSpGOlJ-lZ8RTuhendYGaYA6527Ajj-zdIQpSeaL0JquMoQGQG5acnmhTTt_GnTRvhPS-fugmFKAcAK8TFak01rIi51cwNIQVHif7GMqyifBYo5jINMq1oZvsJXUm94Oc',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfg7TmGKtOVNXI73Ug_XGfbEB67RbzLfjD_S1YwmMFDorshlx7hWpOBkHr1_DOIeTq5NKCjBU3FWHbb3u2WO7uJmyNyrG6bbDfQp9sUqo13DYrQ0pR13bi5p5j7Y9AKUxh57DWJTsvJoL6o6e7jbgOiJRzKvFpJv60yqXCydyOjaiAoIXXqIY7zCP9b9elp51QBbFC4uFikEL-yZmxUTfu-BmUx8x4AGPkpVx5QZlX6C4AWojeBLxH',
    description: 'Forged from high-grade aerospace titanium and finished with 18k brushed gold accents. The Vertex represents the pinnacle of minimal horology.',
    refCode: 'LX-092-G',
    inStock: true,
    badge: 'IN STOCK',
    specs: {
      movement: 'Automatic Caliber V-9',
      diameter: '42mm',
      material: 'Aerospace Titanium & 18k Gold',
      waterResistance: '200m / 20 ATM',
      powerReserve: '72 hours'
    },
    isFeatured: true
  },
  {
    id: 'aura-gold-clip',
    name: 'Aura Gold Clip',
    brand: 'MAISON NOIR',
    category: 'accessories',
    price: 1850,
    rating: 4.9,
    reviewCount: 18,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXbXdwHTqtyidqh1KJDYet90qYVFdfFF58epd6OtiJwLHEeqFk3cKzqg6rk3XR6pMUOMvfD7eY9bgIIwRs0TcZW0zVEGKYpKlRYE0OOM9u256XmKOkQ9lBhSFmnppcvjSY0yLTD2iTmRDKyKKe-U4DP9LhPc-MO0wGA6LqfApou4EgXU1t2O_EhaRf4YF4aFSV01SxwlRzkttsKS5MQVo5sLhYofb_ejf2Q5Efv30s3K35ejg7NvH_',
    description: 'A top-down studio shot of a premium brushed 18k solid gold money clip resting on a textured matte black leather pad.',
    refCode: 'LX-1850-CLIP',
    inStock: true,
    specs: {
      movement: 'N/A',
      diameter: '55mm x 22mm',
      material: '18k Solid Yellow Gold'
    }
  }
];
