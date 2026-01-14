
import React from 'react';
import { Home, Grid, ShoppingBag, User, Heart } from 'lucide-react';

interface MobileNavProps {
  cartCount: number;
  onNavigate: (cat: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ cartCount, onNavigate, onOpenCart, onOpenWishlist }) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[90] bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800 px-6 h-20 flex items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
      <button onClick={() => onNavigate('home')} className="flex flex-col items-center gap-1 text-zinc-400 active:text-zinc-900 transition-colors">
        <Home size={20} />
        <span className="text-[8px] font-bold uppercase tracking-widest">Atelier</span>
      </button>
      <button onClick={() => onNavigate('All')} className="flex flex-col items-center gap-1 text-zinc-400 active:text-zinc-900 transition-colors">
        <Grid size={20} />
        <span className="text-[8px] font-bold uppercase tracking-widest">Shop</span>
      </button>
      <button onClick={onOpenCart} className="relative -mt-10 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 p-5 rounded-full shadow-2xl border-4 border-white dark:border-zinc-950">
        <ShoppingBag size={24} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white">
            {cartCount}
          </span>
        )}
      </button>
      <button onClick={onOpenWishlist} className="flex flex-col items-center gap-1 text-zinc-400 active:text-zinc-900 transition-colors">
        <Heart size={20} />
        <span className="text-[8px] font-bold uppercase tracking-widest">Wish</span>
      </button>
      <button onClick={() => onNavigate('ACCOUNT')} className="flex flex-col items-center gap-1 text-zinc-400 active:text-zinc-900 transition-colors">
        <User size={20} />
        <span className="text-[8px] font-bold uppercase tracking-widest">Account</span>
      </button>
    </div>
  );
};

export default MobileNav;
