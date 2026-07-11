export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  category: string; // e.g., "women", "men", "dresses", "tops", "shoes", "bags", "accessories"
  image: string;
  alternateImage?: string;
  description: string;
  sizes?: string[];
  colors?: { name: string; hex: string }[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Category {
  id: string;
  name: string;
  image?: string;
  isSale?: boolean;
}

export interface LookbookSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  linkText: string;
}
