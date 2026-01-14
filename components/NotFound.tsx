
import React from 'react';
import { Search, ArrowRight, Home, ShoppingBag } from 'lucide-react';

interface NotFoundProps {
  onNavigate: (section: string) => void;
}

const NotFound: React.FC<NotFoundProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-32 text-center animate-in zoom-in-95 duration-700">
      <div className="relative mb-12">
        <h1 className="text-[10rem] md:text-[15rem] font-bold serif text-zinc-100 dark:text-zinc-900 leading-none">404</h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-xl md:text-2xl font-bold serif uppercase tracking-[0.5em] bg-zinc-50/80 dark:bg-zinc-950/80 px-8 py-2">Lost in Style</p>
        </div>
      </div>
      
      <p className="text-zinc-500 text-lg md:text-xl font-light max-w-lg mb-12 leading-relaxed italic">
        The archive you are searching for has been relocated or is temporarily unavailable in our atelier.
      </p>

      <div className="flex flex-col sm:flex-row gap-6 mb-24 w-full max-w-md">
        <button 
          onClick={() => onNavigate('home')}
          className="flex-1 bg-zinc-900 text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] shadow-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Home size={14} /> Back Home
        </button>
        <button 
          onClick={() => onNavigate('All')}
          className="flex-1 border-2 border-zinc-900 dark:border-white py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-zinc-900 hover:text-white transition-all"
        >
          <ShoppingBag size={14} /> Shop Archive
        </button>
      </div>

      <div className="space-y-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Can't find it?</p>
        <div className="relative max-w-sm mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300" size={16} />
          <input 
            type="text" 
            placeholder="Search our atelier..."
            className="w-full bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-2xl pl-12 pr-4 py-4 text-xs focus:border-zinc-900 outline-none transition-all"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-zinc-900 text-white p-2 rounded-xl">
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
