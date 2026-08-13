import { Review, CommunityStyle } from '../types';

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Elena R.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBhPuXm71i17q5ghIWNkSMNNgoxMWza28QmeEyBMgdBzSZKlq7HvkQbl66olF55tDLY1Jp99SbZ9fbLHjbVBdw9QsuLE6U6aFiOi9d-oFbY0vsUG6fZ5jeZmzDWlmZLsQ4eTwCGJ6Xz2u1IppCnGqcFyGjszANqiXVYuJLmwvtTERQRDILpZ_a1H_poD2NU8VtAjPYDkgkvwDB31oB_1rnC4lImk7JuSC6nLoCnHRtu8vTKuv_f46_',
    isVerified: true,
    rating: 5,
    title: 'The Obsidian Chronograph',
    text: 'The weight of this timepiece is incredible. The unboxing experience felt like opening a vault. The matte black finish against the subtle gold indices is exactly what I was looking for. Perfect for evening events.',
    productTitle: 'Obsidian Chronograph Series IV',
    helpfulCount: 124,
    type: 'unboxing',
    date: '3 days ago',
    mediaUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBhPuXm71i17q5ghIWNkSMNNgoxMWza28QmeEyBMgdBzSZKlq7HvkQbl66olF55tDLY1Jp99SbZ9fbLHjbVBdw9QsuLE6U6aFiOi9d-oFbY0vsUG6fZ5jeZmzDWlmZLsQ4eTwCGJ6Xz2u1IppCnGqcFyGjszANqiXVYuJLmwvtTERQRDILpZ_a1H_poD2NU8VtAjPYDkgkvwDB31oB_1rnC4lImk7JuSC6nLoCnHRtu8vTKuv_f46_'
  },
  {
    id: 'rev-2',
    author: 'Marcus T.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfU9lINDYVKdkcSbsNt5x7hxPEjaRxeKsyitrhbb35G2qIBboHrRg_hMlAuOZoUuCCj9UNqRB2KJnqvZC-WGJHS1YBIpEShZGcrUJhcfMXajk0au1ueGkNeFPu9DyNs3HDrHCjsvp_DPwZjnNVbfLMeztgx_B_SXX98quW0Rkaule4-BjpHVExQlpjDAC6KXvOt_52Q4dU1fu-tQlzzLGT0dsSZscpRo4epGJtL_KKJPMA5PV7gHGy',
    isVerified: true,
    rating: 4.5,
    title: 'Gold Link Cufflinks',
    text: 'Understated yet demanding attention. The brushing on the gold catches light beautifully without being overly flashy. Highly recommend for formal wear.',
    productTitle: 'Geometria Cufflinks',
    helpfulCount: 42,
    type: 'text',
    date: '1 week ago'
  },
  {
    id: 'rev-3',
    author: 'Sarah J.',
    isVerified: true,
    rating: 5,
    title: 'Aura Pendant',
    text: 'The chain length is perfect and the pendant itself is heavier than expected, which I love. It feels substantial and premium.',
    productTitle: 'Stellar Pendant',
    helpfulCount: 18,
    type: 'text',
    date: '2 days ago'
  },
  {
    id: 'rev-4',
    author: 'Alexander M.',
    isVerified: true,
    rating: 5,
    title: 'An absolute masterpiece',
    text: 'The weight and finish exceed any expectations. The brushed gold against the dark titanium is striking.',
    productTitle: 'The Obsidian Vertex',
    helpfulCount: 89,
    type: 'text',
    date: '1 month ago'
  },
  {
    id: 'rev-5',
    author: 'Jonathan P.',
    isVerified: true,
    rating: 4,
    title: 'Flawless Virtual Viewing',
    text: 'The virtual viewing experience was flawless. The piece looks exactly as presented. A bold statement for everyday wear.',
    productTitle: 'The Obsidian Vertex',
    helpfulCount: 31,
    type: 'text',
    date: '2 weeks ago'
  }
];

export const COMMUNITY_STYLES: CommunityStyle[] = [
  {
    id: 'cs-1',
    title: 'Vanguard Leather Wallet',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDbaMAQ4sVjRCW-mBJ4ndgEifTe7glIYyjJF0VVjaeCoG6RdnTlr1K2aegzGFYfiEW-3NQ3xtT5QyZU33wS4B6iRVEn79B_XjhJ8X5dgOIE4o8h2BT0quss-mtTqFDkq8UvlAGoqYTHAhBPXsMJCxGz0_usm6DQcqW7EarQO8Gj1A3hYHOUzu5AeBTZEIfhRe6PKr9I2eaqgc3oL5Dg5U8rDzU-VSXyaIO9GDPeiDW2TiwTvLVsszr',
    alt: 'Macro photography of sleek black leather wallet on dark stone',
    author: 'David K.',
    productName: 'Vanguard Bifold Cardholder'
  },
  {
    id: 'cs-2',
    title: 'Stacked Aura Rings',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBb3AxvxT9WZu5qYPr08rxipAjW5D77I4gCXz52gRDDUHUDpWH74dT-HdC0WX1Oj7B5DBphZRV_PWaWV8Oi96CKi544D6NmFT6RCpX2ZHIdyhkUDa81axj91LSzb1RNwDiQN675ByHkrsBlPqz0szL50H3Ud8eyTH0SE8NxWLzToEDwuS08NGhEemZ4H5WbU4CsYoS5_RBzvJBmCWSOngGXcxvbljDM_ODtMMRUtOCKdmfIxpZ37YIs',
    alt: 'Close-up shot of stacked brushed gold rings on hand',
    author: 'Chloe M.',
    productName: 'Aura Gold Ring'
  },
  {
    id: 'cs-3',
    title: 'Minimal Flatlay Essentials',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUxfEI9oZos6Anj4EZIfl3v3yXt3qtQNqwP8mGZqxJb0YCVsoVmLiTKftLyxDGJ_gQZBlsyK60uu5TlfuCAYJCKAc_xAkpb5a0XLDHgI7E1IL-7x-4o5YHBmFRUdEUnNgIZ6bsMfq9dJWvDGVrKjkEwBDQT23Dutnnf9bUQ8ui8knSDckMvIhVbi-VNWlCSQ6zKfSLENs4pJgVbvq4UdvK__0d57_5MMjdihf7L3Q1MZNAE9txAAJP',
    alt: 'Artistic flat lay of matte black sunglasses and gold tie clip',
    author: 'Henrik V.',
    productName: 'Aura Gold Clip'
  },
  {
    id: 'cs-4',
    title: 'Evening Obsidian Clutch',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR-i4WsKMK6BM1GjkFVASc6Gvm8YYrtolSnt2UXZpNiO2CDblVxIaCHYJcEjCUh3ZLqt-3M8HuYY_iirNE4h7hNUkQJuysIf-9ZN-E_1r0viZHRbaPrYHn5aNaEFeIMMHQtWTNjz5Zqbvpglr705dPyMZU8dFlhbXCNOmpUKi3N5xmDmrnoXLVihbAIg8KmgKcPM6sRFglJEg_SzI2KMSg157yjyN4vGNy_JCHKWwD2sgCuvXCzXZh',
    alt: 'Evening clutch bag with gold chain strap on obsidian table',
    author: 'Sophia L.',
    productName: 'Eclipse Tennis Bracelet'
  }
];
