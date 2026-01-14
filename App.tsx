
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
import { Loader2 } from 'lucide-react';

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
  
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('bsf_lang') as Language) || 'EN');
  const [currency, setCurrency] = useState<Currency>(() => (localStorage.getItem('bsf_curr') as Currency) || 'BDT');
  const [isDark, setIsDark] = useState(() => localStorage.getItem('bsf_theme') === 'dark');
  
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>(() => JSON.parse(localStorage.getItem('bsf_orders') || '[]'));
  const [cart, setCart] = useState<CartItem[]>(() => JSON.parse(localStorage.getItem('bsf_cart') || '[]'));
  const [wishlist, setWishlist] = useState<Product[]>(() => JSON.parse(localStorage.getItem('bsf_wishlist') || '[]'));
  
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [itemsToShow, setItemsToShow] = useState(15);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Translation Helper
  const t = (key: string) => {
    const dictionary: any = {
      EN: { home: 'Home', men: 'Men', women: 'Women', new: 'New Arrivals', deals: 'Deals', blog: 'Journal', contact: 'Contact', search: 'Search pieces...', loadMore: 'Discover More Pieces', discovery: 'Discovering...' },
      BN: { home: 'মূল পাতা', men: 'পুরুষ', women: 'নারী', new: 'নতুন সংগ্রহ', deals: 'অফার', blog: 'ব্লগ', contact: 'যোগাযোগ', search: 'খুঁজুন...', loadMore: 'আরও দেখুন', discovery: 'অপেক্ষা করুন...' }
    };
    return dictionary[lang][key] || key;
  };

  const formatPrice = (bdtPrice: number) => {
    if (currency === 'USD') {
      const usdPrice = bdtPrice / 120;
      return `$ ${usdPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `৳ ${bdtPrice.toLocaleString()}`;
  };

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
    localStorage.setItem('bsf_lang', lang);
    localStorage.setItem('bsf_curr', currency);
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark, lang, currency]);

  useEffect(() => {
    localStorage.setItem('bsf_cart', JSON.stringify(cart));
    localStorage.setItem('bsf_wishlist', JSON.stringify(wishlist));
    localStorage.setItem('bsf_orders', JSON.stringify(orders));
    if (currentUser) {
      localStorage.setItem('bsf_user', JSON.stringify(currentUser));
      dbService.syncUser(currentUser);
    }
  }, [cart, wishlist, orders, currentUser]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = currentCategory === 'All' ? true : p.category === currentCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, products, currentCategory]);

  const paginatedProducts = useMemo(() => filteredProducts.slice(0, itemsToShow), [filteredProducts, itemsToShow]);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setItemsToShow(prev => prev + 15);
      setIsLoadingMore(false);
    }, 800);
  };

  const handleNavigation = (section: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (section === 'home') { setView('HOME'); setCurrentCategory('All'); }
    else if (['Men', 'Women', 'All'].includes(section)) { 
      setView('HOME'); 
      setCurrentCategory(section as any); 
      setTimeout(() => document.getElementById('collection-anchor')?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
    else if (section === 'ACCOUNT') {
      if (!currentUser) setIsLoginOpen(true);
      else if (currentUser.role === 'ADMIN' || currentUser.role === 'MANAGER') setView('ADMIN');
      else setView('ACCOUNT');
    }
    else if (section === 'CART') setView('CART');
    else if (section === 'DEALS') setView('DEALS');
    else if (section === 'BLOG') setView('BLOG');
    else if (section === 'SEARCH') setView('SEARCH');
    else if (['about', 'contact', 'privacy', 'faq'].includes(section)) { setInfoPageType(section); setView('INFO'); }
  };

  const handleCheckoutComplete = async (details: OrderDetails) => {
    // Fixed: Added missing paymentStatus property to satisfy Order interface requirements.
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: [...cart],
      subtotal: details.subtotal,
      shipping: details.shipping,
      total: details.total,
      customer: details.customer,
      paymentMethod: details.paymentMethod,
      status: 'PENDING',
      paymentStatus: details.paymentMethod === 'COD' ? 'UNPAID' : 'PAID',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    setOrders(prev => [newOrder, ...prev]);
    await dbService.saveOrder(newOrder);
    setCart([]);
    setView('SUCCESS');
  };

  const handleAddProduct = (p: Product) => {
    setProducts(prev => [p, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleUpdateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const addToCart = (product: any, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === (product.selectedSize || product.sizes[0]));
      if (existing) return prev.map(item => (item.id === product.id && item.selectedSize === (product.selectedSize || product.sizes[0])) ? { ...item, quantity: item.quantity + quantity } : item);
      return [...prev, { ...product, quantity, selectedSize: product.selectedSize || product.sizes[0], selectedColor: product.selectedColor || product.colors[0] }];
    });
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => prev.some(w => w.id === product.id) ? prev.filter(w => w.id !== product.id) : [...prev, product]);
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-zinc-950 text-white">
        <Loader2 className="animate-spin mb-4" size={48} />
        <h2 className="text-xl font-bold uppercase tracking-[0.4em] serif">Black Stone Fashion</h2>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-zinc-950 text-white' : 'bg-zinc-50 text-zinc-900'} pb-20 lg:pb-0`}>
      <Navbar 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} wishlistCount={wishlist.length} cartItems={cart} cartTotal={cart.reduce((a, b) => a + (b.price * b.quantity), 0)}
        lang={lang} currency={currency} isDark={isDark} products={products}
        onCartClick={() => setView('CART')} onWishlistClick={() => handleNavigation('ACCOUNT')}
        onNavigate={handleNavigation} onSearch={(q) => { setSearchQuery(q); setView('SEARCH'); }}
        onToggleLang={() => setLang(l => l === 'EN' ? 'BN' : 'EN')}
        onToggleCurrency={() => setCurrency(c => c === 'BDT' ? 'USD' : 'BDT')}
        onToggleTheme={() => setIsDark(!isDark)}
      />
      
      <main className="pt-20">
        {view === 'HOME' && (
          <>
            <Hero onNavigate={handleNavigation} />
            <div id="collection-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
              <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1">
                  <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {paginatedProducts.map(p => (
                      <ProductCard 
                        key={p.id} product={p} 
                        isWishlisted={wishlist.some(w => w.id === p.id)} 
                        onAddToCart={(prod, qty) => { addToCart(prod, qty); setView('CART'); }} 
                        onToggleWishlist={toggleWishlist}
                        onClick={() => setSelectedProductId(p.id)}
                        formatPrice={formatPrice}
                      />
                    ))}
                  </div>
                  {filteredProducts.length > itemsToShow && (
                    <div className="mt-20 flex justify-center">
                      <button onClick={handleLoadMore} disabled={isLoadingMore} className="px-12 py-5 border-2 border-zinc-900 text-zinc-900 dark:text-white dark:border-white font-bold uppercase tracking-[0.3em] text-[10px] rounded-xl hover:bg-zinc-900 hover:text-white transition-all">
                        {isLoadingMore ? t('discovery') : t('loadMore')}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
        {view === 'SEARCH' && <SearchResults query={searchQuery} results={filteredProducts} wishlist={wishlist} onProductClick={setSelectedProductId} onFilterClick={() => {}} onAddToCart={(p) => addToCart(p, 1)} onToggleWishlist={toggleWishlist} />}
        {view === 'DEALS' && <DealsPage wishlist={wishlist} onProductClick={setSelectedProductId} onAddToCart={(p) => addToCart(p, 1)} onToggleWishlist={toggleWishlist} />}
        {view === 'BLOG' && <BlogPage onNavigate={handleNavigation} />}
        {view === 'INFO' && <InfoPage type={infoPageType} onNavigate={handleNavigation} />}
        {view === 'CART' && <CartPage cart={cart} onUpdateQuantity={(id, col, siz, delta) => setCart(prev => prev.map(i => (i.id === id && i.selectedColor === col && i.selectedSize === siz) ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i))} onRemove={(id, col, siz) => setCart(prev => prev.filter(i => !(i.id === id && i.selectedColor === col && i.selectedSize === siz)))} onCheckout={() => setView('CHECKOUT')} onContinueShopping={() => setView('HOME')} />}
        {view === 'CHECKOUT' && <Checkout cart={cart} subtotal={cart.reduce((a, b) => a + (b.price * b.quantity), 0)} deliveryOptions={DELIVERY_OPTIONS} onBack={() => setView('CART')} onComplete={handleCheckoutComplete} />}
        {view === 'SUCCESS' && <OrderConfirmation order={orders[0]} recommendations={products.slice(0, 4)} onContinueShopping={() => setView('HOME')} />}
        {view === 'ACCOUNT' && currentUser && <UserDashboard user={currentUser} orders={orders} wishlist={wishlist} onUpdateUser={setCurrentUser} onLogout={() => { setCurrentUser(null); localStorage.removeItem('bsf_user'); setView('HOME'); }} onMoveToBag={(p) => { addToCart(p, 1); setView('CART'); }} />}
        {view === 'ADMIN' && currentUser && (currentUser.role === 'ADMIN' || currentUser.role === 'MANAGER') && <AdminDashboard products={products} orders={orders} onAddProduct={handleAddProduct} onUpdateProduct={() => {}} onDeleteProduct={handleDeleteProduct} onUpdateOrderStatus={handleUpdateOrderStatus} />}
      </main>

      <Footer onNavigate={handleNavigation} />
      <ChatBot />
      <MobileNav cartCount={cart.reduce((a, b) => a + b.quantity, 0)} onNavigate={handleNavigation} onOpenCart={() => setView('CART')} onOpenWishlist={() => handleNavigation('ACCOUNT')} />
      <CookieConsent />
      {selectedProductId && <ProductModal product={products.find(p => p.id === selectedProductId)!} onClose={() => setSelectedProductId(null)} onAddToCart={(p, q) => { addToCart(p, q); setSelectedProductId(null); setView('CART'); }} onAddReview={() => {}} />}
      {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} onLogin={(u) => { setCurrentUser(u); handleNavigation('ACCOUNT'); }} />}
    </div>
  );
};

export default App;
