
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
  formatPrice: (price: number) => string;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, isWishlisted, viewMode = 'grid', onAddToCart, onToggleWishlist, onClick, formatPrice 
}) => {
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
        
        <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
           {product.isNew && (
            <span className="bg-zinc-950 text-white text-[8px] font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full shadow-2xl">New Selection</span>
          )}
          {discountPercent > 0 && (
            <span className="bg-white text-zinc-950 text-[8px] font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full shadow-2xl">-{discountPercent}% Offer</span>
          )}
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
          className={`absolute top-6 right-6 p-3 rounded-full transition-all duration-500 z-20 shadow-xl ${
            isWishlisted ? 'bg-zinc-950 text-white scale-110' : 'bg-white/90 backdrop-blur-md text-zinc-950 hover:bg-zinc-950 hover:text-white'
          }`}
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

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
            <p className="text-zinc-950 dark:text-white font-bold text-xl tracking-tighter">{formatPrice(product.price)}</p>
            {product.originalPrice && (
              <p className="text-[9px] text-zinc-400 line-through">{formatPrice(product.originalPrice)}</p>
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
