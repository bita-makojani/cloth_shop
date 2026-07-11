import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'women', name: 'Women' },
  { id: 'men', name: 'Men' },
  { id: 'dresses', name: 'Dresses' },
  { id: 'tops', name: 'Tops' },
  { id: 'shoes', name: 'Shoes' },
  { id: 'bags', name: 'Bags' },
  { id: 'accessories', name: 'Accessories' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Linen Blend Blazer',
    price: 89.99,
    rating: 4.8,
    reviewsCount: 124,
    category: 'women',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80',
    description: 'A tailored single-breasted blazer in structured linen-blend. Classic lapels, decorative buttons at cuffs, and welt front pockets.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Oatmeal', hex: '#EAE5D9' },
      { name: 'Black', hex: '#1C1917' }
    ],
    isBestSeller: true,
  },
  {
    id: 'p2',
    name: 'Ribbed Knit Top',
    price: 29.99,
    rating: 4.6,
    reviewsCount: 98,
    category: 'tops',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80',
    description: 'Form-fitting top in soft ribbed knit with a clean scoop neckline and a straight-cut hem.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Black', hex: '#1C1917' },
      { name: 'Beige', hex: '#F5F2EB' }
    ],
    isBestSeller: true,
  },
  {
    id: 'p3',
    name: 'Wide Leg Trousers',
    price: 59.99,
    rating: 4.7,
    reviewsCount: 76,
    category: 'women',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop&q=80',
    description: 'High-waisted wide trousers crafted in draping fabric with zip fly, hook-and-eye fastening, and side-slit pockets.',
    sizes: ['0', '2', '4', '6', '8', '10'],
    colors: [
      { name: 'Cream', hex: '#FAF6EF' },
      { name: 'Taupe', hex: '#BCA896' }
    ],
    isBestSeller: true,
  },
  {
    id: 'p4',
    name: 'Leather Shoulder Bag',
    price: 79.99,
    rating: 4.9,
    reviewsCount: 112,
    category: 'bags',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80',
    description: 'Structured warm-brown leather shoulder bag with sleek contemporary gold-toned custom hardware and an adjustable strap.',
    colors: [
      { name: 'Tan', hex: '#B87D4B' },
      { name: 'Cognac', hex: '#8B4F1D' }
    ],
    isBestSeller: true,
  },
  {
    id: 'p5',
    name: 'Minimal Strappy Heels',
    price: 49.99,
    rating: 4.5,
    reviewsCount: 64,
    category: 'shoes',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80',
    description: 'Chic, strappy sandals with slender high heels and adjustable gold-buckle ankle straps for maximum sophistication.',
    sizes: ['6', '7', '8', '9', '10'],
    colors: [
      { name: 'Warm Beige', hex: '#DFD5C6' },
      { name: 'Classic Black', hex: '#1C1917' }
    ],
    isBestSeller: true,
  },
  {
    id: 'p6',
    name: 'Oversized Sunglasses',
    price: 19.99,
    rating: 4.7,
    reviewsCount: 53,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
    description: 'Classic oversized retro sunglasses with high-quality UV-protective dark-tinted lenses and a sleek gold accent bridge.',
    colors: [
      { name: 'Tortoise Shell', hex: '#582F0E' },
      { name: 'Jet Black', hex: '#000000' }
    ],
    isBestSeller: true,
  },
  {
    id: 'p7',
    name: 'Silk Blend Patterned Scarf',
    price: 24.99,
    rating: 4.8,
    reviewsCount: 42,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&auto=format&fit=crop&q=80',
    description: 'Elegant square scarf in lightweight, premium silk blend featuring a warm-toned abstract geometric pattern.',
    isNewArrival: true,
  },
  {
    id: 'p8',
    name: 'Chic Beige Trench Coat',
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.9,
    reviewsCount: 88,
    category: 'women',
    image: 'https://images.unsplash.com/photo-1525450824789-227abec59083?w=600&auto=format&fit=crop&q=80',
    description: 'Double-breasted classic trench coat in high-end cotton-blend twill with buttoned epaulettes, wide storm flap, and waist belt.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Desert Beige', hex: '#D7C7B7' },
      { name: 'Midnight', hex: '#1C2E35' }
    ],
    isNewArrival: true,
  }
];
