
import React, { useState } from 'react';
import { Product } from '../types';
import { Heart, Eye, Minus, Plus, Star, AlertCircle, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  viewMode?: 'grid' | 'list';
  onAddToCart: (p: Product, quantity: number) => void;
  onToggleWishlist: (p: Product) => void;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isWishlisted, viewMode = 'grid', onAddToCart, onToggleWishlist, onClick }) => {
  const [quantity, setQuantity] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const increment = (e: React.MouseEvent) => { e.stopPropagation(); setQuantity(prev => Math.min(prev + 1, 10)); };
  const decrement = (e: React.MouseEvent) => { e.stopPropagation(); setQuantity(prev => Math.max(prev - 1, 1)); };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock === 0) return;
    onAddToCart(product, quantity);
    setQuantity(1);
  };

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  if (viewMode === 'list') {
    return (
      <div 
        onClick={onClick}
        className="flex gap-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 rounded-[1.5rem] group cursor-pointer hover:shadow-2xl transition-all duration-700"
      >
        <div className="w-48 h-64 bg-zinc-50 dark:bg-zinc-800 rounded-2xl overflow-hidden shrink-0 relative">
          <img src={product.image} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-1000 grayscale group-hover:grayscale-0" alt={product.name} />
          {discountPercent > 0 && (
            <span className="absolute top-4 left-4 bg-zinc-950 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">-{discountPercent}%</span>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between py-2">
          <div>
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-[10px] text-zinc-400 uppercase tracking-[0.3em] mb-1 font-bold">{product.brand}</p>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 serif tracking-tight">{product.name}</h3>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
                className={`p-3 rounded-full border transition-all duration-500 ${isWishlisted ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-white text-zinc-400 hover:text-zinc-950 border-zinc-100'}`}
              >
                <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-zinc-900 dark:text-zinc-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={10} fill={s <= Math.round(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">{product.rating} / 5</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-6 font-light leading-relaxed">{product.description}</p>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold tracking-tighter text-zinc-900 dark:text-white">৳ {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-sm text-zinc-400 line-through">৳ {product.originalPrice.toLocaleString()}</span>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center bg-zinc-50 dark:bg-zinc-800 rounded-xl p-1.5 border border-zinc-100 dark:border-zinc-700">
               <button onClick={decrement} className="p-2 hover:text-zinc-900 transition-colors"><Minus size={14} /></button>
               <span className="w-10 text-center font-bold text-sm">{quantity}</span>
               <button onClick={increment} className="p-2 hover:text-zinc-900 transition-colors"><Plus size={14} /></button>
            </div>
            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex-1 py-4 px-8 rounded-xl font-bold uppercase tracking-[0.2em] text-[11px] flex items-center justify-center gap-2 transition-all shadow-xl ${
                product.stock === 0 
                  ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed' 
                  : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-95'
              }`}
            >
              {product.stock === 0 ? <><AlertCircle size={14} /> Sold Out</> : <><ShoppingBag size={14} /> Add to Bag</>}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="group relative flex flex-col h-full bg-white dark:bg-zinc-950 transition-all duration-700 hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] rounded-[1.5rem] overflow-hidden cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-[3/4] bg-zinc-50 dark:bg-zinc-900">
        <img 
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image} 
          alt={product.name}
          className={`w-full h-full object-cover origin-center transition-all duration-[2s] ease-out ${isHovered ? 'scale-110 grayscale-0' : 'scale-100 grayscale-[0.3]'}`}
        />
        
        {/* Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
           {product.isNew && (
            <span className="bg-zinc-950 text-white text-[8px] font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full shadow-2xl">New Selection</span>
          )}
          {discountPercent > 0 && (
            <span className="bg-white text-zinc-950 text-[8px] font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full shadow-2xl">-{discountPercent}% Offer</span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
          className={`absolute top-6 right-6 p-3 rounded-full transition-all duration-500 z-20 shadow-xl ${
            isWishlisted ? 'bg-zinc-950 text-white scale-110' : 'bg-white/90 backdrop-blur-md text-zinc-950 hover:bg-zinc-950 hover:text-white'
          }`}
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
        
        {product.stock <= 3 && product.stock > 0 && (
          <span className="absolute bottom-6 left-6 bg-amber-500/90 backdrop-blur-md text-white text-[7px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full z-20">Low Inventory</span>
        )}

        {/* Quick View Overlay */}
        <div className={`absolute inset-0 bg-zinc-950/20 backdrop-blur-[1px] z-10 transition-opacity duration-700 flex items-center justify-center ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
           <div className="bg-white/95 text-zinc-950 px-8 py-4 rounded-full text-[9px] font-bold uppercase tracking-[0.3em] flex items-center gap-2 transform transition-transform duration-700 translate-y-4 group-hover:translate-y-0 shadow-2xl">
             <Eye size={16} /> Discover Details
           </div>
        </div>
      </div>
      
      <div className="p-8">
        <div className="flex justify-between items-start mb-2">
          <p className="text-[9px] text-zinc-400 uppercase tracking-[0.3em] font-bold">{product.brand}</p>
          <div className="flex text-zinc-950 dark:text-zinc-400">
             <Star size={10} fill="currentColor" />
             <span className="text-[8px] font-bold ml-1">{product.rating}</span>
          </div>
        </div>
        <h3 className="text-lg font-bold text-zinc-950 dark:text-white truncate mb-4 serif group-hover:tracking-wider transition-all duration-700">{product.name}</h3>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <p className="text-zinc-950 dark:text-white font-bold text-xl tracking-tighter">৳ {product.price.toLocaleString()}</p>
            {product.originalPrice && (
              <p className="text-[9px] text-zinc-400 line-through">৳ {product.originalPrice.toLocaleString()}</p>
            )}
          </div>
          <button 
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`p-4 rounded-2xl transition-all duration-700 shadow-lg ${
              product.stock === 0 
                ? 'bg-zinc-100 text-zinc-300 cursor-not-allowed' 
                : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-950 dark:text-white hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-zinc-950 group-hover:scale-110 active:scale-90'
            }`}
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
