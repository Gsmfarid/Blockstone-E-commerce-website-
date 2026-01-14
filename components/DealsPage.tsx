
import React from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { Zap, Clock, Star, Gift } from 'lucide-react';

interface DealsPageProps {
  wishlist: Product[];
  onProductClick: (id: string) => void;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
}

const DealsPage: React.FC<DealsPageProps> = ({ wishlist, onProductClick, onAddToCart, onToggleWishlist }) => {
  const deals = PRODUCTS.filter(p => p.originalPrice).slice(0, 6);

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Hero Deals Banner */}
      <section className="relative h-[60vh] flex items-center justify-center bg-zinc-950 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
          alt="Deals Banner"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
        <div className="relative z-10 text-center text-white px-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
            <Zap size={12} className="text-amber-400" /> Flash Event Live
          </div>
          <h1 className="text-6xl md:text-8xl font-bold serif mb-6">THE VAULT</h1>
          <p className="text-zinc-400 text-lg uppercase tracking-[0.4em]">Limited Archives • Up to 40% Selection</p>
          <div className="mt-12 flex justify-center gap-12">
             <div className="text-center">
               <span className="block text-3xl font-bold">12</span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Hours</span>
             </div>
             <div className="text-center">
               <span className="block text-3xl font-bold">45</span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Mins</span>
             </div>
             <div className="text-center">
               <span className="block text-3xl font-bold">22</span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Secs</span>
             </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold serif mb-2">Active Privileges</h2>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Curated discounts for members</p>
          </div>
          <div className="flex gap-4">
             <div className="p-4 bg-zinc-900 text-white rounded-2xl flex items-center gap-3">
               <Gift size={20} className="text-amber-400" />
               <div>
                 <p className="text-[10px] font-bold uppercase tracking-widest">Code: BLACKSTONE10</p>
                 <p className="text-[8px] text-zinc-400">10% OFF FIRST ORDER</p>
               </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {deals.map(product => (
            <div key={product.id} className="relative group">
              <div className="absolute -top-4 -right-4 z-20 bg-amber-500 text-white w-16 h-16 rounded-full flex flex-col items-center justify-center font-bold text-xs shadow-xl rotate-12 group-hover:rotate-0 transition-transform">
                <span className="text-[8px] uppercase tracking-tighter">Save</span>
                ৳ {(product.originalPrice! - product.price).toLocaleString()}
              </div>
              <ProductCard 
                product={product} 
                isWishlisted={wishlist.some(w => w.id === product.id)} 
                onAddToCart={() => onAddToCart(product)} 
                onToggleWishlist={onToggleWishlist} 
                onClick={() => onProductClick(product.id)} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DealsPage;
