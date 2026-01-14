
import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Search, Menu, User, Heart, Globe, Moon, Sun, X, ChevronRight, TrendingUp } from 'lucide-react';
import MiniCart from './MiniCart';
import { CartItem, Language, Currency, Product } from '../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  cartItems: CartItem[];
  cartTotal: number;
  lang: Language;
  currency: Currency;
  isDark: boolean;
  products: Product[];
  onCartClick: () => void;
  onWishlistClick: () => void;
  onNavigate: (section: string) => void;
  onSearch: (query: string) => void;
  onToggleLang: () => void;
  onToggleCurrency: () => void;
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, wishlistCount, cartItems, cartTotal, lang, currency, isDark, products,
  onCartClick, onWishlistClick, onNavigate, onSearch, onToggleLang, onToggleCurrency, onToggleTheme
}) => {
  const [isMiniCartVisible, setIsMiniCartVisible] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (searchQuery.length > 1) {
      const matches = products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery, products]);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] border-b transition-all duration-500 ${isDark ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white/90 backdrop-blur-xl border-zinc-100 text-zinc-900'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-6">
              <button className="lg:hidden p-2 text-zinc-400">
                <Menu size={24} />
              </button>
              <button onClick={() => onNavigate('home')} className="text-2xl font-bold tracking-tighter uppercase group">
                Black Stone <span className="font-light group-hover:tracking-widest transition-all duration-700">Fashion</span>
              </button>
            </div>

            <div className="hidden lg:flex items-center space-x-10">
              {['New Arrivals', 'Men', 'Women', 'Deals', 'Blog'].map(item => (
                <button 
                  key={item}
                  onClick={() => onNavigate(item === 'New Arrivals' ? 'All' : item.toUpperCase() === 'DEALS' ? 'DEALS' : item.toUpperCase() === 'BLOG' ? 'BLOG' : item)} 
                  className="text-[10px] font-bold hover:opacity-60 transition-opacity uppercase tracking-[0.3em]"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4 lg:space-x-8">
              <button onClick={() => setIsSearchOpen(true)} className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                <Search size={18} />
              </button>

              <div className="hidden md:flex items-center border-x border-zinc-100 dark:border-zinc-800 px-6 space-x-6">
                 <button onClick={onToggleLang} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest hover:opacity-60">
                  <Globe size={14} /> {lang}
                </button>
                <button onClick={onToggleTheme} className="hover:opacity-60">
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              </div>

              <button onClick={() => onNavigate('ACCOUNT')} className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                <User size={18} />
              </button>
              
              <div className="relative py-4" onMouseEnter={() => setIsMiniCartVisible(true)} onMouseLeave={() => setIsMiniCartVisible(false)}>
                <button onClick={onCartClick} className="relative text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <ShoppingBag size={18} />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border-2 border-white dark:border-zinc-950">
                      {cartCount}
                    </span>
                  )}
                </button>
                {isMiniCartVisible && <MiniCart items={cartItems} total={cartTotal} onViewCart={onCartClick} />}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Modern Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[200] bg-white dark:bg-zinc-950 animate-in fade-in duration-300">
          <div className="max-w-4xl mx-auto px-6 py-24">
            <div className="flex justify-between items-center mb-16">
               <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-zinc-400">Atelier Search</h2>
               <button onClick={() => setIsSearchOpen(false)} className="p-4 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-full transition-all">
                 <X size={24} />
               </button>
            </div>
            
            <form onSubmit={handleSearchSubmit} className="relative group">
              <input 
                ref={searchInputRef}
                type="text" 
                placeholder="Find your aesthetic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-b-2 border-zinc-100 dark:border-zinc-800 py-6 text-4xl md:text-6xl font-bold serif outline-none focus:border-zinc-900 dark:focus:border-white transition-all placeholder:text-zinc-200 dark:placeholder:text-zinc-800"
              />
              <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-200 group-focus-within:text-zinc-900 transition-colors" size={32} />
            </form>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-8 flex items-center gap-2">
                  <TrendingUp size={14} /> Trending Styles
                </h3>
                <div className="space-y-4">
                  {suggestions.length > 0 ? (
                    suggestions.map(p => (
                      <button 
                        key={p.id} 
                        onClick={() => { onSearch(p.name); setIsSearchOpen(false); }}
                        className="w-full flex items-center gap-6 p-4 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all text-left"
                      >
                        <img src={p.image} className="w-16 h-20 rounded-xl object-cover" />
                        <div>
                          <p className="text-sm font-bold">{p.name}</p>
                          <p className="text-[10px] uppercase tracking-widest text-zinc-400 mt-1">{p.brand}</p>
                        </div>
                        <ChevronRight size={14} className="ml-auto text-zinc-200" />
                      </button>
                    ))
                  ) : (
                    ['Midnight Velvet', 'Winter Cashmere', 'Onyx Leather', 'Silk Series'].map(term => (
                      <button 
                        key={term} 
                        onClick={() => { setSearchQuery(term); handleSearchSubmit(); }}
                        className="block text-xl font-bold hover:tracking-widest transition-all duration-300"
                      >
                        {term}
                      </button>
                    ))
                  )}
                </div>
              </div>
              
              <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-[3rem]">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-8">Quick Navigation</h3>
                <div className="grid grid-cols-2 gap-4">
                  {['Men', 'Women', 'Accessories', 'New Arrivals', 'Deals', 'Journal'].map(cat => (
                    <button 
                      key={cat}
                      onClick={() => onNavigate(cat === 'Journal' ? 'BLOG' : cat.toUpperCase() === 'DEALS' ? 'DEALS' : cat)}
                      className="p-4 bg-white dark:bg-zinc-800 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:shadow-xl hover:-translate-y-1 transition-all"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
