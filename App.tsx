
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Checkout from './components/Checkout';
import CartPage from './components/CartPage';
import OrderConfirmation from './components/OrderConfirmation';
import UserDashboard from './components/UserDashboard';
import LoginModal from './components/LoginModal';
import AdminDashboard from './components/AdminDashboard';
import MobileNav from './components/MobileNav';
import CookieConsent from './components/CookieConsent';
import SearchResults from './components/SearchResults';
import DealsPage from './components/DealsPage';
import BlogPage from './components/BlogPage';
import InfoPage from './components/InfoPage';
import NotFound from './components/NotFound';
import { dbService } from './services/dbService';
import { Product, CartItem, DeliveryOption, OrderDetails, User, Order, OrderStatus, Language, Currency } from './types';
import { 
  ShoppingCart, X, ArrowRight, Heart, Trash2, SlidersHorizontal, 
  Truck, Zap, Calendar, CheckCircle2, Lock, MessageCircle, 
  LayoutGrid, List, Search, ChevronRight, Home, FilterX, Loader2 
} from 'lucide-react';

const DELIVERY_OPTIONS: DeliveryOption[] = [
  { id: 'standard', name: 'Standard Delivery', price: 60, description: '3-5 Business Days' },
  { id: 'express', name: 'Express Shipping', price: 150, description: '1-2 Business Days' },
  { id: 'next-day', name: 'Premium Next Day', price: 250, description: 'Guaranteed Tomorrow' },
];

const App: React.FC = () => {
  type View = 'HOME' | 'CHECKOUT' | 'SUCCESS' | 'ADMIN' | 'CART' | 'ACCOUNT' | 'SEARCH' | 'DEALS' | 'BLOG' | 'INFO' | '404';
  const [view, setView] = useState<View>('HOME');
  const [infoPageType, setInfoPageType] = useState<string>('about');
  const [loading, setLoading] = useState(true);
  
  const [currentCategory, setCurrentCategory] = useState<'All' | 'Men' | 'Women'>('All');
  
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('bsf_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [lang, setLang] = useState<Language>('EN');
  const [currency, setCurrency] = useState<Currency>('BDT');
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('bsf_theme');
    return saved === 'dark';
  });
  
  const [products, setProducts] = useState<Product[]>([]);
  
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('bsf_orders');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('bsf_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('bsf_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'NEWEST' | 'PRICE_LOW' | 'PRICE_HIGH' | 'RATING'>('NEWEST');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState<[number, number] | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(8);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        const data = await dbService.getAllProducts();
        setProducts(data);
      } catch (e) {
        console.error("Failed to load products:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    localStorage.setItem('bsf_theme', isDark ? 'dark' : 'light');
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('bsf_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bsf_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('bsf_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('bsf_user', JSON.stringify(currentUser));
      dbService.syncUser(currentUser);
    }
    else localStorage.removeItem('bsf_user');
  }, [currentUser]);

  const allBrands = useMemo(() => Array.from(new Set(products.map(p => p.brand))).sort(), [products]);

  const selectedProduct = useMemo(() => 
    products.find(p => p.id === selectedProductId) || null,
    [products, selectedProductId]
  );

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesCategory = currentCategory === 'All' ? true : p.category === currentCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = priceRange ? (p.price >= priceRange[0] && p.price <= priceRange[1]) : true;
      const matchesSize = selectedSizes.length > 0 ? p.sizes.some(s => selectedSizes.includes(s)) : true;
      const matchesColor = selectedColors.length > 0 ? p.colors.some(c => selectedColors.includes(c)) : true;
      const matchesBrand = selectedBrands.length > 0 ? selectedBrands.includes(p.brand) : true;
      const matchesRating = selectedRatings.length > 0 ? selectedRatings.some(r => p.rating >= r) : true;
      const matchesStock = inStockOnly ? p.stock > 0 : true;
      return matchesCategory && matchesSearch && matchesPrice && matchesSize && matchesColor && matchesBrand && matchesRating && matchesStock;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case 'PRICE_LOW': return a.price - b.price;
        case 'PRICE_HIGH': return b.price - a.price;
        case 'RATING': return b.rating - a.rating;
        case 'NEWEST': return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        default: return 0;
      }
    });

    return result;
  }, [searchQuery, priceRange, selectedSizes, selectedColors, selectedBrands, selectedRatings, inStockOnly, sortBy, products, currentCategory]);

  const paginatedProducts = useMemo(() => filteredProducts.slice(0, itemsToShow), [filteredProducts, itemsToShow]);

  const handleLoadMore = useCallback(() => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setItemsToShow(prev => prev + 4);
      setIsLoadingMore(false);
    }, 800);
  }, []);

  const resetFilters = () => {
    setPriceRange(null);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedBrands([]);
    setSelectedRatings([]);
    setInStockOnly(false);
    setSearchQuery('');
    setCurrentCategory('All');
  };

  const addToCart = (product: Product | any, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => 
        item.id === product.id && 
        item.selectedSize === (product.selectedSize || product.sizes[0]) &&
        item.selectedColor === (product.selectedColor || product.colors[0])
      );
      
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && 
           item.selectedSize === (product.selectedSize || product.sizes[0]) &&
           item.selectedColor === (product.selectedColor || product.colors[0])) 
          ? { ...item, quantity: item.quantity + quantity } 
          : item
        );
      }
      
      return [...prev, { 
        ...product, 
        quantity,
        selectedSize: product.selectedSize || product.sizes[0],
        selectedColor: product.selectedColor || product.colors[0]
      }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, color: string, size: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedColor === color && item.selectedSize === size) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string, color: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedColor === color && item.selectedSize === size)));
  };

  const handleOrderComplete = async (details: OrderDetails) => {
    const earnedPoints = Math.floor(details.total * 0.01);
    const newOrder: Order = {
      id: Math.floor(Math.random() * 90000 + 10000).toString(),
      items: details.items, 
      subtotal: details.subtotal, 
      shipping: details.shipping,
      total: details.total, 
      customer: details.customer, 
      paymentMethod: details.paymentMethod,
      status: 'PENDING', 
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    const success = await dbService.saveOrder(newOrder);

    if (success) {
      setOrders(prev => [newOrder, ...prev]);
      if (currentUser) {
        setCurrentUser({
          ...currentUser,
          loyaltyPoints: currentUser.loyaltyPoints + earnedPoints
        });
      }
      setLastOrder(newOrder);
      setCart([]);
      setView('SUCCESS');
    } else {
      alert("Something went wrong with the database. Please try again.");
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => prev.some(w => w.id === product.id) 
      ? prev.filter(w => w.id !== product.id) 
      : [...prev, product]
    );
  };

  const cartSubtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavigation = (section: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (section === 'home') {
      setView('HOME');
      setCurrentCategory('All');
    } else if (section === 'Men' || section === 'Women' || section === 'All') {
      setView('HOME');
      setCurrentCategory(section as any);
      setTimeout(() => {
        document.getElementById('collection-anchor')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (section === 'ADMIN') {
      if (currentUser?.role === 'ADMIN') setView('ADMIN');
      else setIsLoginOpen(true);
    } else if (section === 'CART') {
      setView('CART');
    } else if (section === 'ACCOUNT') {
      if (currentUser) setView('ACCOUNT');
      else setIsLoginOpen(true);
    } else if (section === 'DEALS') {
      setView('DEALS');
    } else if (section === 'BLOG') {
      setView('BLOG');
    } else if (['about', 'contact', 'faq', 'privacy', 'terms', 'returns'].includes(section)) {
      setInfoPageType(section);
      setView('INFO');
    } else if (section === 'SEARCH') {
      setView('SEARCH');
    } else {
      setView('404');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('HOME');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-zinc-950 text-white">
        <Loader2 className="animate-spin mb-4" size={48} />
        <h2 className="text-xl font-bold uppercase tracking-[0.4em] serif">Black Stone Fashion</h2>
        <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-2 animate-pulse">Syncing Cloud Database...</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-zinc-950 text-white' : 'bg-zinc-50 text-zinc-900'} selection:bg-zinc-900 selection:text-white pb-20 lg:pb-0`}>
      <Navbar 
        cartCount={cartCount} wishlistCount={wishlist.length} cartItems={cart} cartTotal={cartSubtotal}
        lang={lang} currency={currency} isDark={isDark}
        products={products}
        onCartClick={() => setView('CART')} onWishlistClick={() => setView('ACCOUNT')}
        onNavigate={handleNavigation}
        onSearch={(q) => { setSearchQuery(q); setView('SEARCH'); }}
        onToggleLang={() => setLang(l => l === 'EN' ? 'BN' : 'EN')}
        onToggleCurrency={() => setCurrency(c => c === 'BDT' ? 'USD' : 'BDT')}
        onToggleTheme={() => setIsDark(!isDark)}
      />
      
      <main className="animate-in fade-in duration-700">
        {view === 'HOME' && (
          <>
            <Hero onNavigate={handleNavigation} />
            <div id="collection-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-12">
                <button onClick={() => handleNavigation('home')} className="hover:text-zinc-900 flex items-center gap-1"><Home size={12} /> Home</button>
                <ChevronRight size={10} />
                <span className="text-zinc-900 dark:text-white">{currentCategory} Collections</span>
              </nav>

              <div className="flex flex-col lg:flex-row gap-12">
                <aside className={`lg:w-72 shrink-0 space-y-12 transition-all ${isFiltersVisible ? 'block' : 'hidden lg:block'}`}>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-6">Price Range</h4>
                    <div className="space-y-3">
                      {[
                        { label: 'Under ৳ 10,000', range: [0, 10000] },
                        { label: '৳ 10k - 20k', range: [10000, 20000] },
                        { label: '৳ 20,000+', range: [20000, 100000] }
                      ].map(r => (
                        <button 
                          key={r.label}
                          onClick={() => setPriceRange(priceRange?.[0] === r.range[0] ? null : r.range as [number, number])}
                          className={`block text-xs uppercase tracking-widest transition-all ${priceRange?.[0] === r.range[0] ? 'text-zinc-900 font-bold' : 'text-zinc-500 hover:text-zinc-900'}`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-6">Brands</h4>
                    <div className="space-y-3">
                      {allBrands.map(brand => (
                        <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            checked={selectedBrands.includes(brand)}
                            onChange={() => setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand])}
                            className="w-4 h-4 border-zinc-200 rounded text-zinc-900 focus:ring-0"
                          />
                          <span className="text-xs uppercase tracking-widest text-zinc-500 group-hover:text-zinc-900">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 border-t border-zinc-100">
                    <button onClick={resetFilters} className="w-full py-4 border border-zinc-900 text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-900 hover:text-white transition-all">
                      Reset Filters
                    </button>
                  </div>
                </aside>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
                      <input 
                        type="text" 
                        placeholder="Search for pieces..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none"
                      />
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 border-r border-zinc-100 pr-6 mr-2">
                        <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-zinc-900 text-white' : 'text-zinc-400'}`}><LayoutGrid size={18} /></button>
                        <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-zinc-900 text-white' : 'text-zinc-400'}`}><List size={18} /></button>
                      </div>

                      <select 
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="bg-transparent text-[10px] font-bold uppercase tracking-widest outline-none cursor-pointer"
                      >
                        <option value="NEWEST">Newest First</option>
                        <option value="PRICE_LOW">Price: Low to High</option>
                        <option value="PRICE_HIGH">Price: High to Low</option>
                        <option value="RATING">Highest Rated</option>
                      </select>
                    </div>
                  </div>

                  {filteredProducts.length === 0 ? (
                    <div className="py-32 text-center animate-in fade-in zoom-in-95">
                      <h3 className="text-xl font-bold mb-2">No pieces found</h3>
                      <button onClick={resetFilters} className="mt-8 text-[10px] font-bold uppercase tracking-widest text-zinc-900 border-b-2 border-zinc-900 pb-1">Clear all criteria</button>
                    </div>
                  ) : (
                    <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                      {paginatedProducts.map(product => (
                        <ProductCard 
                          key={product.id} 
                          product={product} 
                          viewMode={viewMode}
                          isWishlisted={wishlist.some(p => p.id === product.id)} 
                          onAddToCart={addToCart} 
                          onToggleWishlist={toggleWishlist} 
                          onClick={() => setSelectedProductId(product.id)} 
                        />
                      ))}
                    </div>
                  )}

                  {filteredProducts.length > itemsToShow && (
                    <div className="mt-20 flex justify-center">
                      <button 
                        onClick={handleLoadMore}
                        disabled={isLoadingMore}
                        className="px-12 py-5 border-2 border-zinc-900 text-zinc-900 font-bold uppercase tracking-[0.3em] text-[10px] rounded-xl hover:bg-zinc-900 hover:text-white transition-all"
                      >
                        {isLoadingMore ? 'Discovering...' : 'Discover More Pieces'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {view === 'SEARCH' && <SearchResults query={searchQuery} results={filteredProducts} wishlist={wishlist} onProductClick={setSelectedProductId} onFilterClick={() => setIsFiltersVisible(!isFiltersVisible)} onAddToCart={addToCart} onToggleWishlist={toggleWishlist} />}
        {view === 'DEALS' && <DealsPage wishlist={wishlist} onProductClick={setSelectedProductId} onAddToCart={addToCart} onToggleWishlist={toggleWishlist} />}
        {view === 'BLOG' && <BlogPage onNavigate={handleNavigation} />}
        {view === 'INFO' && <InfoPage type={infoPageType} onNavigate={handleNavigation} />}
        {view === '404' && <NotFound onNavigate={handleNavigation} />}
        {view === 'CART' && <CartPage cart={cart} onUpdateQuantity={updateCartQuantity} onRemove={removeFromCart} onCheckout={() => currentUser ? setView('CHECKOUT') : setIsLoginOpen(true)} onContinueShopping={() => handleNavigation('home')} />}
        {view === 'CHECKOUT' && <Checkout cart={cart} subtotal={cartSubtotal} deliveryOptions={DELIVERY_OPTIONS} onBack={() => setView('CART')} onComplete={handleOrderComplete} />}
        {view === 'SUCCESS' && lastOrder && <OrderConfirmation order={lastOrder} recommendations={products.filter(p => !lastOrder.items.some(item => item.id === p.id)).slice(0, 4)} onContinueShopping={() => handleNavigation('home')} />}
        {view === 'ACCOUNT' && currentUser && <UserDashboard user={currentUser} orders={orders} wishlist={wishlist} onUpdateUser={setCurrentUser} onLogout={handleLogout} onMoveToBag={(p) => { addToCart(p); toggleWishlist(p); }} />}
        {view === 'ADMIN' && currentUser?.role === 'ADMIN' && <AdminDashboard products={products} orders={orders} onAddProduct={(p) => setProducts([p, ...products])} onUpdateProduct={(p) => setProducts(products.map(prev => prev.id === p.id ? p : prev))} onDeleteProduct={(id) => setProducts(products.filter(p => p.id !== id))} onUpdateOrderStatus={(id, status) => setOrders(orders.map(o => o.id === id ? { ...o, status } : o))} />}
      </main>

      <Footer onNavigate={handleNavigation} />
      <ChatBot />
      <MobileNav cartCount={cartCount} onNavigate={handleNavigation} onOpenCart={() => setView('CART')} onOpenWishlist={() => setView('ACCOUNT')} />
      <CookieConsent />

      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProductId(null)} onAddToCart={addToCart} onAddReview={(id, rev) => setProducts(products.map(p => p.id === id ? { ...p, reviews: [...(p.reviews || []), { ...rev, id: Date.now().toString(), date: '2024-03-23' }] } : p))} />}
      {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} onLogin={(u) => { setCurrentUser(u); if (view === 'CART') setView('CHECKOUT'); }} />}
    </div>
  );
};

export default App;
