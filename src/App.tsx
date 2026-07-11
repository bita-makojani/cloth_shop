/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  ArrowRight,
  Play,
  Star,
  Check,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Instagram,
  Facebook,
  Plus,
  Minus,
  Eye,
  Sparkles,
  ChevronRight,
  User,
  ShoppingBag as BagIcon,
} from 'lucide-react';

import { Product, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './data';

export default function App() {
  // Navigation & UI States
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLookbookOpen, setIsLookbookOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Active States & Filters
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // E-Commerce Functional States (stored in LocalStorage)
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // Notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load state from local storage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem('lunora_cart');
    const storedWishlist = localStorage.getItem('lunora_wishlist');
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {
        console.error(e);
      }
    }
    if (storedWishlist) {
      try {
        setWishlist(JSON.parse(storedWishlist));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save state to local storage when modified
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('lunora_cart', JSON.stringify(newCart));
  };

  const saveWishlist = (newWishlist: Product[]) => {
    setWishlist(newWishlist);
    localStorage.setItem('lunora_wishlist', JSON.stringify(newWishlist));
  };

  // Helper trigger for dynamic toast notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add to Cart
  const handleAddToCart = (product: Product, size?: string, color?: string) => {
    const finalSize = size || (product.sizes && product.sizes[0]) || undefined;
    const finalColor = color || (product.colors && product.colors[0]?.name) || undefined;

    const existingIndex = cart.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.selectedSize === finalSize &&
        item.selectedColor === finalColor
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      saveCart(updated);
    } else {
      saveCart([
        ...cart,
        {
          product,
          quantity: 1,
          selectedSize: finalSize,
          selectedColor: finalColor,
        },
      ]);
    }
    triggerToast(`Added ${product.name} to bag`);
  };

  // Modify Cart Item Quantity
  const handleUpdateCartQuantity = (index: number, delta: number) => {
    const updated = [...cart];
    const newQuantity = updated[index].quantity + delta;
    if (newQuantity <= 0) {
      updated.splice(index, 1);
    } else {
      updated[index].quantity = newQuantity;
    }
    saveCart(updated);
  };

  // Remove from Cart
  const handleRemoveFromCart = (index: number) => {
    const updated = [...cart];
    updated.splice(index, 1);
    saveCart(updated);
  };

  // Toggle Wishlist
  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      const updated = wishlist.filter((item) => item.id !== product.id);
      saveWishlist(updated);
      triggerToast(`Removed ${product.name} from wishlist`);
    } else {
      saveWishlist([...wishlist, product]);
      triggerToast(`Saved ${product.name} to wishlist`);
    }
  };

  // Newsletter Submit
  const handleSubscribeNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    triggerToast('Thank you for subscribing! Your 10% code is: LUNORA10');
  };

  // Filtered Products based on selection
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;
    // Category check
    if (selectedCategory !== 'All') {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    // Search query check
    if (searchQuery.trim()) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return result;
  }, [selectedCategory, searchQuery]);

  // Calculations for checkout
  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // Lookbook slides data
  const lookbookSlides = [
    {
      id: 0,
      title: 'Beige Silk Elegance',
      subtitle: 'VOL. I — THE SILK EDITS',
      description: 'Highlighting architectural draping, luxurious texture, and a modern neutral landscape.',
      image: '/src/assets/images/fashion_hero_model_1783410551615.jpg',
    },
    {
      id: 1,
      title: 'Modern Tailoring',
      subtitle: 'VOL. II — CONTEMPORARY COATS',
      description: 'Sharp lines meet rich, earthy textured materials to redefine classic styles.',
      image: '/src/assets/images/category_mens_collection_1783410569096.jpg',
    },
    {
      id: 2,
      title: 'Architectural Silhouettes',
      subtitle: 'VOL. III — EVENING DRAMA',
      description: 'Sophisticated draping fabrics and structured accessories capturing effortless luxury.',
      image: '/src/assets/images/category_dresses_1783410583783.jpg',
    },
  ];

  const activeSlide = lookbookSlides[activeHeroIndex];

  return (
    <div className="min-h-screen bg-art-bg text-art-text selection:bg-art-gold selection:text-white flex flex-col font-sans relative overflow-x-hidden">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-art-text text-art-bg text-xs uppercase tracking-widest py-3 px-6 shadow-xl flex items-center gap-3 border border-art-text/10"
          >
            <Check className="w-4 h-4 text-art-gold" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- UPPER PROMO HEADER --- */}
      <div className="bg-art-text text-art-bg text-[10px] uppercase tracking-[0.25em] py-2.5 text-center px-4 font-light border-b border-art-gold/10">
        Complimentary worldwide shipping on orders over $150 • Enjoy 30-day elegant returns
      </div>

      {/* --- HEADER --- */}
      <header className="sticky top-0 z-40 bg-art-bg/90 backdrop-blur-md border-b border-art-text/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-trigger"
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-art-text hover:text-art-gold transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Desktop Navigation Left */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] font-medium text-art-text">
            <a
              href="#collections"
              className="hover:text-art-gold transition-colors relative py-2 group"
            >
              Collections
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-art-gold transition-all group-hover:w-full"></span>
            </a>
            <a
              href="#categories"
              className="hover:text-art-gold transition-colors relative py-2 group"
            >
              Categories
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-art-gold transition-all group-hover:w-full"></span>
            </a>
            <a
              href="#best-sellers"
              className="hover:text-art-gold transition-colors relative py-2 group"
            >
              Best Sellers
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-art-gold transition-all group-hover:w-full"></span>
            </a>
          </nav>

          {/* Center Brand Logo */}
          <a
            id="brand-logo"
            href="#"
            className="flex flex-col items-center select-none"
          >
            <span className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-[0.25em] text-art-text italic leading-none">
              Lunora
            </span>
            <span className="text-[8px] uppercase tracking-[0.5em] text-art-gold font-semibold mt-1">
              Atelier
            </span>
          </a>

          {/* Desktop Navigation Right & Icons */}
          <div className="flex items-center gap-1 sm:gap-4">
            <button
              id="search-button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-art-text hover:text-art-gold transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            
            <button
              id="wishlist-button"
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 text-art-text hover:text-art-gold transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-art-gold text-[#FAF8F5] text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              id="cart-button"
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-art-text hover:text-art-gold transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-art-text text-art-bg text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* --- HERO BANNER SECTION --- */}
      <section id="hero" className="relative bg-[#FAF8F5] border-b border-art-text/10 overflow-hidden">
        {/* Artistic background geometric patterns */}
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full border border-art-gold/10 pointer-events-none"></div>
        <div className="absolute bottom-[5%] left-[45%] w-px h-32 bg-art-gold/20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Info Column */}
            <div className="lg:col-span-6 flex flex-col justify-center relative">
              <span className="text-[10px] uppercase tracking-[0.4em] text-art-gold font-semibold mb-3 block">
                {activeSlide.subtitle}
              </span>
              
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[5.5rem] leading-[0.95] font-light text-art-text mb-6 tracking-tight">
                The <br /><span className="italic text-art-gold">Silk</span> & Leather Series
              </h1>
              
              <p className="text-art-text/80 text-sm sm:text-base leading-relaxed mb-8 max-w-sm font-light">
                A pristine curation of fluid textures and structured lines. Featuring our luxurious signature warm-brown structured leather handbag.
              </p>

              <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                <a
                  href="#best-sellers"
                  className="bg-art-text text-art-bg px-10 py-4 text-xs font-medium uppercase tracking-widest hover:bg-art-gold transition-colors inline-flex items-center gap-3 group"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                
                <button
                  id="lookbook-trigger"
                  onClick={() => setIsLookbookOpen(true)}
                  className="flex items-center gap-3.5 text-xs font-semibold uppercase tracking-widest text-art-text hover:text-art-gold transition-colors group"
                >
                  <span className="w-10 h-10 rounded-full border border-art-text/20 flex items-center justify-center group-hover:border-art-gold transition-colors">
                    <Play className="w-3.5 h-3.5 fill-art-text ml-0.5 group-hover:fill-art-gold" />
                  </span>
                  <span className="border-b border-art-text pb-1 group-hover:border-art-gold">Watch Lookbook Film</span>
                </button>
              </div>

              {/* Vertical Rail Text */}
              <div className="absolute bottom-[-100px] left-[-40px] transform -rotate-90 origin-left text-[9px] uppercase tracking-[0.5em] text-art-text/30 whitespace-nowrap hidden xl:block">
                Paris • Milan • London • Tokyo
              </div>

              {/* Mini Features badges in Left column bottom */}
              <div className="grid grid-cols-3 gap-4 mt-20 pt-8 border-t border-art-text/10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
                  <div className="p-1.5 rounded-full bg-art-bg border border-art-text/10">
                    <Truck className="w-4 h-4 text-art-gold" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-art-text">Free Shipping</h4>
                    <p className="text-[9px] text-art-text/50">On orders over $99</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
                  <div className="p-1.5 rounded-full bg-art-bg border border-art-text/10">
                    <RotateCcw className="w-4 h-4 text-art-gold" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-art-text">Easy Returns</h4>
                    <p className="text-[9px] text-art-text/50">30-day returns</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
                  <div className="p-1.5 rounded-full bg-art-bg border border-art-text/10">
                    <ShieldCheck className="w-4 h-4 text-art-gold" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-art-text">Secure Checkout</h4>
                    <p className="text-[9px] text-art-text/50">100% protected</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Column (Editorial Frame with Sandstone Arches) */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end min-h-[500px] items-center">
              
              {/* Architectural Background Elements (CSS-based sandstone/arches) from theme */}
              <div className="absolute bottom-0 right-12 w-[85%] h-[90%] bg-art-sandstone rounded-t-full opacity-30 pointer-events-none" />
              <div className="absolute bottom-8 right-24 w-[280px] h-[390px] bg-art-sand rounded-t-full border border-art-text/5 pointer-events-none" />
              <div className="absolute -bottom-4 right-4 w-32 h-32 bg-[#FAF8F5]/60 backdrop-blur-sm rounded-full blur-xl pointer-events-none" />

              {/* Floating Accessory Labels from template */}
              <div className="absolute top-8 left-8 z-20 hidden xl:flex flex-col gap-4 pointer-events-none">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-px bg-art-gold"></div>
                  <span className="text-[9px] uppercase tracking-widest text-art-text/60">Gold Geometric accessories</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-px bg-art-gold"></div>
                  <span className="text-[9px] uppercase tracking-widest text-art-text/60">Sandstone Pedestal</span>
                </div>
              </div>

              {/* Main Photo Card Frame */}
              <div className="relative w-full max-w-md sm:max-w-lg aspect-[3/4] overflow-hidden shadow-2xl group border-[12px] border-[#F5F1EE] bg-art-bg z-10">
                <div className="absolute inset-0 bg-gradient-to-t from-art-text/30 via-transparent to-art-text/10 z-10 pointer-events-none" />
                
                {/* Elegant active slide transitions */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeHeroIndex}
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                <div className="absolute bottom-6 left-6 z-20 text-art-bg">
                  <span className="text-[9px] uppercase tracking-widest text-art-sand font-semibold block mb-1">
                    Editorial Spotlight
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-light text-white tracking-wide">
                    {activeSlide.title}
                  </h3>
                </div>
              </div>

              {/* Vertical slider buttons on right edge */}
              <div className="absolute -right-4 lg:-right-10 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-20">
                <span className="text-[10px] text-art-text/50 font-mono">01</span>
                <div className="w-px h-16 bg-art-text/20 relative">
                  <div
                    className="absolute left-0 w-full bg-art-gold transition-all duration-500"
                    style={{
                      height: '33.3%',
                      top: `${activeHeroIndex * 33.3}%`,
                    }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveHeroIndex(idx)}
                      className={`w-2.5 h-2.5 rounded-full border transition-all ${
                        activeHeroIndex === idx
                          ? 'bg-art-text border-art-text'
                          : 'bg-transparent border-art-text/20 hover:border-art-gold'
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-art-text/50 font-mono">03</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- QUICK CIRCLES CATEGORIES --- */}
      <section id="categories" className="py-12 bg-white border-b border-stone-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-art-text/60">
              Curated Collections
            </h3>
            <span className="text-xs text-art-gold uppercase tracking-[0.15em] font-medium">
              Filter Active View
            </span>
          </div>

          <div className="flex items-center gap-6 sm:gap-10 overflow-x-auto pb-4 scrollbar-none justify-start lg:justify-center">
            
            {/* Custom "All" button */}
            <button
              onClick={() => setSelectedCategory('All')}
              className="flex flex-col items-center gap-3 group shrink-0"
            >
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  selectedCategory === 'All'
                    ? 'border-art-gold bg-art-bg'
                    : 'border-transparent bg-art-sand/40 hover:bg-art-bg group-hover:border-art-gold/40'
                }`}
              >
                <Sparkles className={`w-6 h-6 ${selectedCategory === 'All' ? 'text-art-gold' : 'text-art-text/40'}`} />
              </div>
              <span className={`text-[11px] uppercase tracking-wider transition-colors ${
                selectedCategory === 'All' ? 'text-art-gold font-bold' : 'text-art-text/70 font-medium'
              }`}>
                All Picks
              </span>
            </button>

            {/* Loop categories with standard images */}
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory.toLowerCase() === cat.id.toLowerCase();
              
              // Get nice placeholder image for category circle
              let catImg = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=150';
              if (cat.id === 'men') catImg = '/src/assets/images/category_mens_collection_1783410569096.jpg';
              if (cat.id === 'women') catImg = '/src/assets/images/fashion_hero_model_1783410551615.jpg';
              if (cat.id === 'dresses') catImg = '/src/assets/images/category_dresses_1783410583783.jpg';
              if (cat.id === 'tops') catImg = 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=150';
              if (cat.id === 'shoes') catImg = 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=150';
              if (cat.id === 'bags') catImg = 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150';
              if (cat.id === 'accessories') catImg = 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=150';

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="flex flex-col items-center gap-3 group shrink-0"
                >
                  <div
                    className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all duration-300 relative ${
                      isActive
                        ? 'border-art-gold scale-105 shadow-md'
                        : 'border-art-text/10 hover:border-art-gold/40'
                    }`}
                  >
                    <img
                      src={catImg}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className={`text-[11px] uppercase tracking-wider transition-colors ${
                    isActive ? 'text-art-gold font-bold' : 'text-art-text/70 font-medium'
                  }`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}

            {/* Custom SALE category as shown in screenshot (Filled black circle with white text) */}
            <button
              onClick={() => setSelectedCategory('Sale')}
              className="flex flex-col items-center gap-3 group shrink-0"
            >
              <div
                className={`w-16 h-16 rounded-full bg-art-text border-2 transition-all duration-300 flex items-center justify-center ${
                  selectedCategory === 'Sale'
                    ? 'border-art-gold scale-105'
                    : 'border-transparent hover:scale-105'
                }`}
              >
                <span className="text-[10px] text-art-bg font-bold uppercase tracking-widest">
                  Sale
                </span>
              </div>
              <span className={`text-[11px] uppercase tracking-wider transition-colors ${
                selectedCategory === 'Sale' ? 'text-art-gold font-bold' : 'text-art-text/70 font-medium'
              }`}>
                Hot Deals
              </span>
            </button>

          </div>
        </div>
      </section>

      {/* --- GRID BY CATEGORY SECTION ("Find Your Perfect Style") --- */}
      <section id="collections" className="py-20 bg-art-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-12 gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-art-gold font-semibold mb-2 block">
                SHOP BY CATEGORY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-art-text font-light">
                Find Your Perfect Style
              </h2>
            </div>
            <a
              href="#best-sellers"
              className="text-xs uppercase tracking-[0.15em] font-semibold text-art-text hover:text-art-gold transition-colors flex items-center gap-2 group"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Women's Collection */}
            <div
              onClick={() => setSelectedCategory('women')}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer shadow-md"
            >
              <img
                src="/src/assets/images/fashion_hero_model_1783410551615.jpg"
                alt="Women's Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-art-text/80 via-art-text/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-art-bg">
                <h4 className="text-xs uppercase tracking-widest text-art-sand/80 font-medium mb-1">Explore</h4>
                <p className="font-serif text-xl font-light">Women's Collection</p>
                <span className="text-[10px] uppercase tracking-wider text-art-gold mt-2 inline-flex items-center gap-1 group-hover:underline">
                  Explore Now <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Card 2: Men's Collection */}
            <div
              onClick={() => setSelectedCategory('men')}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer shadow-md"
            >
              <img
                src="/src/assets/images/category_mens_collection_1783410569096.jpg"
                alt="Men's Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-art-text/80 via-art-text/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-art-bg">
                <h4 className="text-xs uppercase tracking-widest text-art-sand/80 font-medium mb-1">Explore</h4>
                <p className="font-serif text-xl font-light">Men's Collection</p>
                <span className="text-[10px] uppercase tracking-wider text-art-gold mt-2 inline-flex items-center gap-1 group-hover:underline">
                  Explore Now <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Card 3: Dresses */}
            <div
              onClick={() => setSelectedCategory('dresses')}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer shadow-md"
            >
              <img
                src="/src/assets/images/category_dresses_1783410583783.jpg"
                alt="Dresses"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-art-text/80 via-art-text/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-art-bg">
                <h4 className="text-xs uppercase tracking-widest text-art-sand/80 font-medium mb-1">Elegant</h4>
                <p className="font-serif text-xl font-light">Dresses</p>
                <span className="text-[10px] uppercase tracking-wider text-art-gold mt-2 inline-flex items-center gap-1 group-hover:underline">
                  Explore Now <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Card 4: Accessories */}
            <div
              onClick={() => setSelectedCategory('accessories')}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer shadow-md"
            >
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
                alt="Accessories"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-art-text/80 via-art-text/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-art-bg">
                <h4 className="text-xs uppercase tracking-widest text-art-sand/80 font-medium mb-1">Luxury</h4>
                <p className="font-serif text-xl font-light">Accessories</p>
                <span className="text-[10px] uppercase tracking-wider text-art-gold mt-2 inline-flex items-center gap-1 group-hover:underline">
                  Explore Now <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- PROMO GRID BANNERS --- */}
      <section className="py-12 bg-art-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Promo 1: Spring Sale */}
            <div className="relative h-[280px] sm:h-[350px] overflow-hidden bg-art-sand/30 group flex items-center shadow-lg border border-art-text/5">
              <div className="absolute inset-0 w-full h-full">
                <img
                  src="https://images.unsplash.com/photo-1525450824789-227abec59083?w=800"
                  alt="Spring Sale"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-art-bg/80 mix-blend-multiply md:bg-art-bg/40" />
              </div>
              <div className="relative z-10 px-8 sm:px-12 max-w-md text-art-text">
                <span className="text-[10px] uppercase tracking-[0.25em] text-art-gold font-bold block mb-2">
                  LIMITED TIME OFFER
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light leading-tight mb-4 text-art-text">
                  Spring Edit<br />Up to 50% Off
                </h3>
                <button
                  onClick={() => {
                    setSelectedCategory('Sale');
                    const element = document.getElementById('best-sellers');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-art-text hover:text-art-gold py-2 border-b-2 border-art-text hover:border-art-gold transition-colors"
                >
                  Shop The Sale <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Promo 2: New Arrivals */}
            <div className="relative h-[280px] sm:h-[350px] overflow-hidden bg-art-sand/30 group flex items-center shadow-lg border border-art-text/5">
              <div className="absolute inset-0 w-full h-full">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800"
                  alt="New Arrivals"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-art-text/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="relative z-10 px-8 sm:px-12 max-w-md text-art-bg md:text-art-text md:bg-art-bg/95 md:p-8 md:shadow-md">
                <span className="text-[10px] uppercase tracking-[0.25em] text-art-gold font-bold block mb-2">
                  NEW ARRIVALS
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light leading-tight mb-4 text-white md:text-art-text">
                  Atelier Drops<br />Just Landed
                </h3>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    const element = document.getElementById('best-sellers');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-white md:text-art-text hover:text-art-gold py-2 border-b-2 border-white md:border-art-text hover:border-art-gold transition-colors"
                >
                  Explore New In <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- BEST SELLERS / PRODUCT LIST SECTION --- */}
      <section id="best-sellers" className="py-20 bg-art-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-12 gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-art-gold font-semibold mb-2 block">
                BEST SELLERS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-art-text font-light">
                {selectedCategory === 'All' ? 'Our Most Loved Picks' : `${selectedCategory} Collection`}
              </h2>
            </div>
            
            {/* Show clear filter info if filtered */}
            {selectedCategory !== 'All' && (
              <button
                onClick={() => setSelectedCategory('All')}
                className="text-xs uppercase tracking-[0.15em] text-art-gold hover:text-art-text font-semibold underline"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Fallback if no products */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-art-bg border border-art-text/10">
              <p className="text-art-text/60 text-sm tracking-wider uppercase">
                No items match your active search or filter.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 bg-art-text text-art-bg px-6 py-2.5 text-xs uppercase tracking-widest hover:bg-art-gold transition-colors"
              >
                Show All Items
              </button>
            </div>
          ) : (
            /* Product Cards Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => {
                const inWishlist = wishlist.some((item) => item.id === product.id);

                return (
                  <div
                    key={product.id}
                    className="group flex flex-col relative"
                  >
                    
                    {/* Image container */}
                    <div className="relative aspect-[3/4] bg-art-sand/25 overflow-hidden mb-4 shadow-sm border border-art-text/5">
                      
                      {/* Wishlist Icon */}
                      <button
                        onClick={() => handleToggleWishlist(product)}
                        className={`absolute top-4 right-4 z-20 p-2.5 rounded-full bg-art-bg/85 backdrop-blur-sm shadow-sm transition-transform duration-300 active:scale-95 ${
                          inWishlist ? 'text-red-500' : 'text-art-text hover:text-art-gold'
                        }`}
                        aria-label="Toggle Wishlist"
                      >
                        <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
                      </button>

                      {/* Best Seller Badge */}
                      {product.isBestSeller && (
                        <span className="absolute top-4 left-4 z-20 bg-art-text text-art-bg text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 font-semibold">
                          BEST SELLER
                        </span>
                      )}

                      {/* Image tag */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        referrerPolicy="no-referrer"
                      />

                      {/* Quick action slide-up on desktop */}
                      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-art-text/70 via-art-text/20 to-transparent z-20 hidden md:block">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedProduct(product)}
                            className="flex-1 bg-art-bg hover:bg-white text-art-text text-[10px] uppercase tracking-widest py-3 font-semibold transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Eye className="w-3.5 h-3.5" /> Quick View
                          </button>
                          
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="flex-1 bg-art-text hover:bg-art-gold text-art-bg text-[10px] uppercase tracking-widest py-3 font-semibold transition-colors border border-art-text/10"
                          >
                            + Quick Add
                          </button>
                        </div>
                      </div>

                      {/* Mini mobile quick buttons */}
                      <div className="absolute bottom-3 right-3 z-20 md:hidden flex flex-col gap-2">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="p-2.5 rounded-full bg-art-bg/90 shadow-md text-art-text"
                          aria-label="Quick View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="p-2.5 rounded-full bg-art-text text-art-bg shadow-md"
                          aria-label="Add to cart"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                    </div>

                    {/* Product Details info */}
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-lg font-light text-art-text group-hover:text-art-gold transition-colors">
                          {product.name}
                        </h4>
                        
                        {/* Rating stars */}
                        <div className="flex items-center gap-1.5 mt-1">
                          <div className="flex text-art-gold">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < Math.floor(product.rating) ? 'fill-current' : 'text-art-text/20'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-art-text/40 font-mono">
                            ({product.reviewsCount})
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-semibold font-mono text-art-text">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-art-text/40 line-through block font-mono">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

          {/* Trust badges footer below products */}
          <div className="mt-24 bg-art-text text-art-bg py-12 px-6 sm:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 rounded-none">
            
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 text-art-gold border border-art-gold/10">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-art-bg font-semibold mb-1">Free Shipping</h4>
                <p className="text-xs text-art-sand/75 font-light">On orders over $99. Fast secure transit.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 text-art-gold border border-art-gold/10">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-art-bg font-semibold mb-1">Easy Returns</h4>
                <p className="text-xs text-art-sand/75 font-light">30-day elegant return window policy.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 text-art-gold border border-art-gold/10">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-art-bg font-semibold mb-1">Secure Checkout</h4>
                <p className="text-xs text-art-sand/75 font-light">100% protected checkout gateway.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 text-art-gold border border-art-gold/10">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-art-bg font-semibold mb-1">24/7 Support</h4>
                <p className="text-xs text-art-sand/75 font-light">Our style consultants are here to guide you.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* --- NEWSLETTER SIGNUP BANNER ("Join Our Style List") --- */}
      <section className="py-16 bg-art-bg border-t border-b border-art-text/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-art-sandstone/15 p-8 sm:p-12 shadow-md border border-art-text/5">
            
            {/* Left Image crop */}
            <div className="lg:col-span-4 aspect-[4/3] lg:aspect-[3/4] overflow-hidden shadow-sm border border-art-text/5">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600"
                alt="Lunora Style"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right form text panel */}
            <div className="lg:col-span-8 lg:pl-8 flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-[0.3em] text-art-gold font-bold mb-2 block">
                GET 10% OFF YOUR FIRST ORDER
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-art-text font-light mb-4">
                Join Our Style List
              </h2>
              <p className="text-art-text/80 text-sm sm:text-base leading-relaxed mb-8 max-w-lg font-light">
                Sign up for exclusive offers, preview lookbooks, early access to new arrivals, and high-end style inspiration.
              </p>

              {newsletterSubscribed ? (
                <div className="p-6 bg-art-bg border border-art-gold max-w-md">
                  <p className="text-art-gold text-xs uppercase tracking-widest font-bold flex items-center gap-2 mb-1">
                    <Check className="w-4 h-4" /> Subscribed Successfully
                  </p>
                  <p className="text-xs text-art-text/70">
                    Use code <strong className="text-art-text font-mono">LUNORA10</strong> at checkout for 10% off your initial wardrobe edit.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribeNewsletter}
                  className="flex flex-col sm:flex-row gap-4 max-w-md w-full"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-4 py-4 text-xs font-light tracking-wide bg-art-bg border border-art-text/20 focus:outline-none focus:border-art-gold rounded-none text-art-text"
                  />
                  <button
                    type="submit"
                    className="bg-art-text text-art-bg hover:bg-art-gold hover:text-art-bg text-xs uppercase tracking-[0.25em] font-semibold py-4 px-8 transition-colors rounded-none whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-art-text text-art-sand/80 text-xs py-16 border-t border-art-text/20 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
            
            {/* Col 1: Brand details */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <h3 className="font-serif text-2xl font-light uppercase tracking-widest text-art-bg">
                Lunora <span className="italic text-art-gold">Atelier</span>
              </h3>
              <p className="leading-relaxed font-light text-art-sand/70 max-w-xs">
                Timeless fashion for every moment. Designed with elegance, tailored with precision, and made with clean, sustainable, earth-conscious practices.
              </p>
              
              {/* Social icons */}
              <div className="flex gap-4 mt-2">
                <a
                  href="#"
                  className="p-2 bg-white/5 hover:bg-white/15 text-art-bg rounded-none transition-colors border border-art-sand/10"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4 text-art-gold" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-white/5 hover:bg-white/15 text-art-bg rounded-none transition-colors border border-art-sand/10"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4 text-art-gold" />
                </a>
              </div>
            </div>

            {/* Col 2: Shop links */}
            <div className="lg:col-span-2">
              <h4 className="text-xs uppercase tracking-[0.25em] text-art-gold font-semibold mb-6">
                Shop
              </h4>
              <ul className="flex flex-col gap-3.5 font-light text-art-sand/85">
                <li><a href="#best-sellers" onClick={() => setSelectedCategory('All')} className="hover:text-art-gold transition-colors">All Products</a></li>
                <li><a href="#best-sellers" onClick={() => setSelectedCategory('women')} className="hover:text-art-gold transition-colors">New Arrivals</a></li>
                <li><a href="#best-sellers" onClick={() => setSelectedCategory('women')} className="hover:text-art-gold transition-colors">Women</a></li>
                <li><a href="#best-sellers" onClick={() => setSelectedCategory('men')} className="hover:text-art-gold transition-colors">Men</a></li>
                <li><a href="#best-sellers" onClick={() => setSelectedCategory('Sale')} className="hover:text-art-gold transition-colors">Sale</a></li>
              </ul>
            </div>

            {/* Col 3: Customer Care */}
            <div className="lg:col-span-2">
              <h4 className="text-xs uppercase tracking-[0.25em] text-art-gold font-semibold mb-6">
                Customer Care
              </h4>
              <ul className="flex flex-col gap-3.5 font-light text-art-sand/85">
                <li><a href="#" className="hover:text-art-gold transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-art-gold transition-colors">Shipping & Delivery</a></li>
                <li><a href="#" className="hover:text-art-gold transition-colors">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-art-gold transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-art-gold transition-colors">FAQs</a></li>
              </ul>
            </div>

            {/* Col 4: About Us */}
            <div className="lg:col-span-2">
              <h4 className="text-xs uppercase tracking-[0.25em] text-art-gold font-semibold mb-6">
                About Us
              </h4>
              <ul className="flex flex-col gap-3.5 font-light text-art-sand/85">
                <li><a href="#" className="hover:text-art-gold transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-art-gold transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-art-gold transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-art-gold transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-art-gold transition-colors">Store Locator</a></li>
              </ul>
            </div>

            {/* Col 5: Stay connected input form */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.25em] text-art-gold font-semibold">
                Stay Connected
              </h4>
              <p className="font-light text-art-sand/60 leading-normal">
                Sign up for updates and get 10% off your first order.
              </p>
              
              <div className="relative border-b border-art-sand/20 py-2 mt-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-transparent border-none text-xs text-art-bg focus:outline-none w-full pr-8 font-light placeholder:text-art-sand/40"
                />
                <button
                  onClick={() => triggerToast('Successfully subscribed via footer')}
                  className="absolute right-0 top-1/2 -translate-y-1/2 hover:text-art-gold text-art-sand/40"
                  aria-label="Submit footer email"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-art-sand/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-art-sand/50 text-[11px] font-light">
            <p>© {new Date().getFullYear()} LUNORA ATELIER. All Rights Reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-art-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-art-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- CART DRAWER OVERLAY --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-art-bg z-50 shadow-2xl flex flex-col border-l border-art-text/10"
            >
              {/* Header */}
              <div className="p-6 border-b border-art-text/10 flex items-center justify-between bg-art-bg">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-art-text" />
                  <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-art-text">
                    Your Wardrobe Edit ({cartCount})
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-art-text/50 hover:text-art-text transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <ShoppingBag className="w-12 h-12 text-art-gold/30 mb-4" />
                    <p className="text-art-text/60 text-xs uppercase tracking-widest font-semibold">Your bag is empty</p>
                    <p className="text-art-text/40 text-xs mt-2 max-w-xs font-light">Explore our curated collections and add pieces to your wardrobe edit.</p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        const element = document.getElementById('best-sellers');
                        element?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="mt-6 bg-art-text text-art-bg px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-art-gold transition-colors"
                    >
                      Start Exploring
                    </button>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 border-b border-art-text/5 pb-6 last:border-0 last:pb-0"
                    >
                      <div className="w-20 aspect-[3/4] bg-art-sand/30 overflow-hidden shrink-0 border border-art-text/5">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-serif text-base font-light text-art-text">
                              {item.product.name}
                            </h4>
                            <span className="text-xs font-semibold font-mono text-art-text">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>

                          <p className="text-[10px] text-art-text/50 mt-1 uppercase tracking-wider">
                            {item.selectedSize && `Size: ${item.selectedSize}`}
                            {item.selectedSize && item.selectedColor && ' • '}
                            {item.selectedColor && `Color: ${item.selectedColor}`}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity selector */}
                          <div className="flex items-center border border-art-text/20 bg-art-sand/10">
                            <button
                              onClick={() => handleUpdateCartQuantity(idx, -1)}
                              className="p-1.5 hover:bg-art-sand/20 text-art-text/70"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3.5 text-xs font-semibold font-mono text-art-text">{item.quantity}</span>
                            <button
                              onClick={() => handleUpdateCartQuantity(idx, 1)}
                              className="p-1.5 hover:bg-art-sand/20 text-art-text/70"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Delete */}
                          <button
                            onClick={() => handleRemoveFromCart(idx)}
                            className="text-xs text-art-text/50 hover:text-red-500 transition-colors uppercase tracking-widest font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Checkout Panel */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-art-text/10 bg-art-bg">
                  <div className="space-y-3.5 mb-6">
                    <div className="flex justify-between text-xs text-art-text/60 uppercase tracking-widest">
                      <span>Subtotal</span>
                      <span className="font-mono text-art-text">${cartSubtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-art-text/60 uppercase tracking-widest">
                      <span>Shipping</span>
                      <span className="text-art-gold font-semibold">Complimentary</span>
                    </div>
                    <div className="h-px bg-art-text/5" />
                    <div className="flex justify-between text-art-text font-bold uppercase tracking-widest">
                      <span>Total</span>
                      <span className="font-mono text-sm">${cartSubtotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      triggerToast('Redirecting to secure premium checkout...');
                      saveCart([]);
                      setIsCartOpen(false);
                    }}
                    className="w-full bg-art-text hover:bg-art-gold text-art-bg hover:text-art-bg text-xs uppercase tracking-[0.25em] font-semibold py-4.5 transition-all text-center"
                  >
                    Proceed To Checkout
                  </button>
                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- WISHLIST DRAWER OVERLAY --- */}
      <AnimatePresence>
        {isWishlistOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-art-bg z-50 shadow-2xl flex flex-col border-l border-art-text/10"
            >
              {/* Header */}
              <div className="p-6 border-b border-art-text/10 flex items-center justify-between bg-art-bg">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500 fill-current" />
                  <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-art-text">
                    Your Wishlist ({wishlist.length})
                  </h3>
                </div>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="p-2 text-art-text/50 hover:text-art-text transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <Heart className="w-12 h-12 text-art-gold/30 mb-4" />
                    <p className="text-art-text/60 text-xs uppercase tracking-widest font-semibold">Wishlist is empty</p>
                    <p className="text-art-text/40 text-xs mt-2 max-w-xs font-light">Bookmark your favorite luxury pieces to review or add them to your cart later.</p>
                  </div>
                ) : (
                  wishlist.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-4 border-b border-art-text/5 pb-6 last:border-0 last:pb-0"
                    >
                      <div className="w-20 aspect-[3/4] bg-art-sand/20 overflow-hidden shrink-0 border border-art-text/5">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-serif text-base font-light text-art-text">
                              {product.name}
                            </h4>
                            <span className="text-xs font-semibold font-mono text-art-text">
                              ${product.price.toFixed(2)}
                            </span>
                          </div>
                          <p className="text-[10px] text-art-text/50 mt-1 uppercase tracking-wider">
                            {product.category}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {/* Add to bag */}
                          <button
                            onClick={() => {
                              handleAddToCart(product);
                              // Remove from wishlist optional
                            }}
                            className="bg-art-text text-art-bg hover:bg-art-gold hover:text-art-bg text-[10px] uppercase tracking-widest font-semibold py-2 px-4 transition-colors"
                          >
                            Add To Bag
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => handleToggleWishlist(product)}
                            className="text-xs text-art-text/50 hover:text-red-500 transition-colors uppercase tracking-widest font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- QUICK VIEW PRODUCT MODAL --- */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-4xl bg-art-bg z-50 shadow-2xl flex flex-col md:flex-row border border-art-text/10 overflow-hidden"
            >
              {/* Image side */}
              <div className="w-full md:w-1/2 aspect-[3/4] bg-art-sand/20 relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {selectedProduct.isBestSeller && (
                  <span className="absolute top-4 left-4 bg-art-text text-art-bg text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 font-semibold">
                    Best Seller
                  </span>
                )}
              </div>

              {/* Text / Options side */}
              <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto max-h-[500px] md:max-h-none">
                
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-art-gold font-bold">
                      {selectedProduct.category}
                    </span>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="p-1 hover:text-art-gold text-art-text/50 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-art-text mb-2">
                    {selectedProduct.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-xl font-bold font-mono text-art-text">
                      ${selectedProduct.price.toFixed(2)}
                    </span>
                    {selectedProduct.originalPrice && (
                      <span className="text-sm text-art-text/40 line-through font-mono">
                        ${selectedProduct.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Rating summary */}
                  <div className="flex items-center gap-2 mb-6 pb-6 border-b border-art-text/10">
                    <div className="flex text-art-gold">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                           key={i}
                           className={`w-4.5 h-4.5 ${
                             i < Math.floor(selectedProduct.rating) ? 'fill-current' : 'text-art-text/20'
                           }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-art-text">
                      {selectedProduct.rating}
                    </span>
                    <span className="text-xs text-art-text/40">
                      • {selectedProduct.reviewsCount} verified reviews
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-art-text/80 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    {selectedProduct.description}
                  </p>

                  {/* Size options if available */}
                  {selectedProduct.sizes && (
                    <div className="mb-6">
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-art-text mb-3">
                        Select Size
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes.map((sz) => (
                          <button
                            key={sz}
                            className="border border-art-text/20 hover:border-art-gold hover:text-art-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors min-w-[44px]"
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Color options if available */}
                  {selectedProduct.colors && (
                    <div className="mb-8">
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-art-text mb-3">
                        Select Color
                      </h4>
                      <div className="flex gap-3">
                        {selectedProduct.colors.map((clr) => (
                          <button
                            key={clr.name}
                            className="w-7 h-7 rounded-full border border-art-text/20 flex items-center justify-center p-0.5"
                            style={{ backgroundColor: clr.hex }}
                            title={clr.name}
                          >
                            <span className="sr-only">{clr.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 bg-art-text hover:bg-art-gold text-art-bg hover:text-art-bg text-xs uppercase tracking-widest font-semibold py-4 transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add To Bag
                  </button>

                  <button
                    onClick={() => {
                      handleToggleWishlist(selectedProduct);
                    }}
                    className="p-4 border border-art-text/20 hover:border-art-gold text-art-text hover:text-art-gold transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- LOOKBOOK WATCH MODAL --- */}
      <AnimatePresence>
        {isLookbookOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLookbookOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
            />

            {/* Lookbook Slideshow modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-3xl bg-art-text text-art-bg z-50 shadow-2xl p-6 sm:p-10 border border-white/5"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-art-gold font-bold block mb-1">
                    SEASONAL EXPERIENCE
                  </span>
                  <h3 className="font-serif text-2xl font-light text-art-bg">
                    Spring Summer Lookbook Vol. I
                  </h3>
                </div>
                <button
                  onClick={() => setIsLookbookOpen(false)}
                  className="p-1 text-art-sand/60 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Simulated Cinematic frame with slideshow controls */}
              <div className="relative aspect-video bg-black overflow-hidden mb-6 flex items-center justify-center group shadow-inner">
                <img
                  src={lookbookSlides[activeHeroIndex].image}
                  alt="Slide preview"
                  className="w-full h-full object-cover opacity-75 group-hover:scale-102 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                
                {/* Simulated center Play button overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 z-10">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center animate-pulse mb-3 cursor-pointer hover:scale-105 transition-transform">
                    <Play className="w-6 h-6 text-white fill-white ml-1" />
                  </div>
                  <span className="text-xs uppercase tracking-widest font-semibold text-white">
                    Play Cinematic Edit (01:42)
                  </span>
                </div>
              </div>

              {/* Lookbook controls description */}
              <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4 border-t border-white/10 pt-4 text-xs">
                <p className="text-art-sand/70 max-w-md font-light">
                  Crafted around smooth warm sandstone arches, wooden columns, and draped neutral linen to showcase architectural silk blazers and leather handbags in natural desert sunlight.
                </p>
                <div className="flex gap-2 shrink-0">
                  {lookbookSlides.map((slide) => (
                    <button
                      key={slide.id}
                      onClick={() => setActiveHeroIndex(slide.id)}
                      className={`px-3 py-1.5 border uppercase tracking-wider text-[10px] font-semibold transition-colors ${
                        activeHeroIndex === slide.id
                          ? 'border-art-gold text-art-gold bg-white/10'
                          : 'border-white/10 text-art-sand/60 hover:text-white'
                      }`}
                    >
                      Vol {slide.id + 1}
                    </button>
                  ))}
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- SEARCH OVERLAY --- */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-art-bg/98 backdrop-blur-sm flex flex-col p-6 sm:p-12 md:p-20"
          >
            <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col justify-start">
              
              <div className="flex justify-between items-center mb-16">
                <span className="font-serif text-2xl uppercase tracking-wider text-art-text font-light">
                  LUNORA <span className="text-art-gold italic">ATELIER</span>
                </span>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="p-2 text-art-text hover:text-art-gold transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Search Form Input */}
              <div className="border-b border-art-text/30 py-6 mb-8 flex items-center">
                <Search className="w-6 h-6 text-art-text/40 mr-4" />
                <input
                  type="text"
                  autoFocus
                  placeholder="What are you looking for?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none text-2xl sm:text-4xl text-art-text focus:outline-none w-full font-light tracking-wide placeholder-art-text/25"
                />
              </div>

              {/* Suggested quick terms */}
              <div className="mb-12">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-art-text/60 mb-3">
                  Suggested Searches
                </h4>
                <div className="flex flex-wrap gap-3">
                  {['Blazer', 'Leather Bag', 'Silk Scarf', 'Trousers', 'Knit Top'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-4 py-2 bg-art-bg border border-art-text/10 text-art-text hover:border-art-gold text-xs transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Instant Search Results count */}
              {searchQuery.trim() && (
                <div>
                  <p className="text-xs text-art-text/60 mb-6 uppercase tracking-wider">
                    Found {filteredProducts.length} items for "{searchQuery}"
                  </p>
                  
                  {/* Miniature list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-2">
                    {filteredProducts.slice(0, 4).map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setSelectedProduct(p);
                          setIsSearchOpen(false);
                        }}
                        className="flex gap-4 p-2 bg-art-bg border border-art-text/5 hover:border-art-gold cursor-pointer transition-colors"
                      >
                        <div className="w-12 aspect-[3/4] bg-art-sand/20 overflow-hidden shrink-0">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <h4 className="text-sm font-semibold text-art-text">{p.name}</h4>
                          <span className="text-xs text-art-text/60 font-mono">${p.price.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      const element = document.getElementById('best-sellers');
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-6 bg-art-text text-art-bg text-xs uppercase tracking-widest font-semibold px-8 py-3.5 hover:bg-art-gold hover:text-art-bg transition-colors"
                  >
                    View All Results
                  </button>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- MOBILE COLLAPSED NAVIGATION MENU --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
            />

            {/* Menu drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-full max-w-sm bg-art-bg z-50 shadow-2xl flex flex-col p-6 border-r border-art-text/10"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-serif text-xl tracking-wider uppercase font-semibold text-art-text">
                  Lunora <span className="italic text-art-gold font-light">Atelier</span>
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-art-text/60 hover:text-art-gold transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-6 text-base uppercase tracking-[0.2em] font-medium text-art-text mb-12">
                <a
                  href="#collections"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-art-gold py-2 border-b border-art-text/5"
                >
                  Collections
                </a>
                <a
                  href="#categories"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-art-gold py-2 border-b border-art-text/5"
                >
                  Categories
                </a>
                <a
                  href="#best-sellers"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-art-gold py-2 border-b border-art-text/5"
                >
                  Best Sellers
                </a>
                <a
                  href="#best-sellers"
                  onClick={() => {
                    setSelectedCategory('Sale');
                    setIsMobileMenuOpen(false);
                  }}
                  className="hover:text-art-gold py-2 border-b border-art-text/5"
                >
                  Special Sale
                </a>
              </nav>

              <div className="mt-auto border-t border-art-text/10 pt-8 space-y-4">
                <div className="flex items-center gap-3 text-art-text/80">
                  <User className="w-5 h-5 text-art-gold" />
                  <span className="text-xs uppercase tracking-wider">My Account</span>
                </div>
                <p className="text-art-text/55 text-[10px] uppercase tracking-widest leading-normal font-mono">
                  LUNORA ATELIER CO. © {new Date().getFullYear()}
                </p>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
