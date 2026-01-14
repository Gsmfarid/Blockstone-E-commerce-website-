
import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';
import { FilterX, SlidersHorizontal, Search } from 'lucide-react';

interface SearchResultsProps {
  query: string;
  results: Product[];
  wishlist: Product[];
  onProductClick: (id: string) => void;
  onFilterClick: () => void;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ 
  query, results, wishlist, onProductClick, onFilterClick, onAddToCart, onToggleWishlist 
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h1 className="text-5xl font-bold serif mb-4">Results for <span className="italic">"{query}"</span></h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Discovering {results.length} curated pieces</p>
        </div>
        <button 
          onClick={onFilterClick}
          className="flex items-center gap-3 px-8 py-4 bg-zinc-900 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-2xl hover:opacity-90 transition-opacity"
        >
          <SlidersHorizontal size={14} /> Refine Results
        </button>
      </div>

      {results.length === 0 ? (
        <div className="py-32 text-center bg-white dark:bg-zinc-900 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
          <div className="w-24 h-24 bg-zinc-50 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-8">
            <FilterX size={48} className="text-zinc-200" />
          </div>
          <h3 className="text-2xl font-bold serif mb-4">No pieces matched your search</h3>
          <p className="text-zinc-500 max-w-sm mx-auto text-sm leading-relaxed mb-12">
            Try adjusting your criteria or exploring our trending collections for inspiration.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-12 py-5 bg-zinc-900 text-white rounded-2xl font-bold uppercase tracking-widest text-[10px]">Back to Collections</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {results.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              isWishlisted={wishlist.some(w => w.id === product.id)} 
              onAddToCart={onAddToCart} 
              onToggleWishlist={onToggleWishlist} 
              onClick={() => onProductClick(product.id)} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
