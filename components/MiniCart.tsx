
import React from 'react';
import { CartItem } from '../types';
import { ShoppingBag, ArrowRight } from 'lucide-react';

interface MiniCartProps {
  items: CartItem[];
  total: number;
  onViewCart: () => void;
}

const MiniCart: React.FC<MiniCartProps> = ({ items, total, onViewCart }) => {
  const previewItems = items.slice(0, 3);

  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-white shadow-2xl border border-zinc-100 rounded-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-[100]">
      <div className="p-4 border-b border-zinc-50 bg-zinc-50/50">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900 flex items-center gap-2">
          <ShoppingBag size={14} /> Recently Added
        </h3>
      </div>

      <div className="max-h-64 overflow-y-auto scroll-hide">
        {items.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-zinc-400 italic">Your bag is empty</p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-50">
            {previewItems.map((item) => (
              <div key={item.id} className="p-4 flex gap-3 group">
                <div className="w-16 h-20 bg-zinc-100 rounded overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-zinc-900 truncate">{item.name}</p>
                  <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-2">{item.category}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500">Qty: {item.quantity}</span>
                    <span className="font-bold">৳ {item.price.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
            {items.length > 3 && (
              <div className="p-2 text-center bg-zinc-50/30">
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest">
                  + {items.length - 3} more items
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="p-4 bg-zinc-50 border-t border-zinc-100">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-zinc-500 uppercase tracking-widest font-medium">Subtotal</span>
            <span className="text-sm font-bold text-zinc-900">৳ {total.toLocaleString()}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={onViewCart}
              className="text-[10px] font-bold uppercase tracking-widest text-zinc-900 border border-zinc-900 py-2.5 hover:bg-zinc-900 hover:text-white transition-all"
            >
              View Bag
            </button>
            <button className="text-[10px] font-bold uppercase tracking-widest text-white bg-zinc-900 py-2.5 flex items-center justify-center gap-1 hover:bg-zinc-800 transition-all">
              Checkout <ArrowRight size={12} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MiniCart;
