
import React, { useState } from 'react';
import { CartItem } from '../types';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Tag, ChevronLeft, ShieldCheck } from 'lucide-react';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, color: string, size: string, delta: number) => void;
  onRemove: (id: string, color: string, size: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ cart, onUpdateQuantity, onRemove, onCheckout, onContinueShopping }) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discount = promoApplied ? subtotal * 0.1 : 0; // 10% simulated discount
  const shipping = subtotal > 50000 ? 0 : 60;
  const tax = subtotal * 0.05; // 5% VAT
  const total = subtotal - discount + shipping + tax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === 'BLACKSTONE10') {
      setPromoApplied(true);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-48 text-center animate-in fade-in duration-700">
        <div className="w-24 h-24 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-8 text-zinc-300">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-4xl font-bold mb-4 serif">Your Bag is Empty</h2>
        <p className="text-zinc-500 mb-12 font-light">It looks like you haven't added any pieces to your collection yet.</p>
        <button 
          onClick={onContinueShopping}
          className="bg-zinc-900 text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-zinc-800 transition-all shadow-xl"
        >
          Discover Collections
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Item List */}
        <div className="lg:col-span-8 flex-1">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h1 className="text-5xl font-bold serif mb-2">Shopping Bag</h1>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">{cart.length} Pieces Curated</p>
            </div>
            <button 
              onClick={onContinueShopping}
              className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 flex items-center gap-2"
            >
              <ChevronLeft size={14} /> Continue Shopping
            </button>
          </div>

          <div className="space-y-8">
            {cart.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex flex-col sm:flex-row gap-8 p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 group hover:shadow-xl transition-all">
                <div className="w-full sm:w-40 aspect-[3/4] bg-zinc-50 dark:bg-zinc-800 rounded-2xl overflow-hidden shrink-0">
                  <img src={item.image} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-1000" alt={item.name} />
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-1">{item.brand}</p>
                      <h3 className="text-xl font-bold serif mb-2">{item.name}</h3>
                      <div className="flex gap-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Color: <span className="text-zinc-900 dark:text-white">{item.selectedColor}</span></span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Size: <span className="text-zinc-900 dark:text-white">{item.selectedSize}</span></span>
                      </div>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id, item.selectedColor, item.selectedSize)}
                      className="p-3 text-zinc-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-6 mt-8">
                    <div className="flex items-center bg-zinc-50 dark:bg-zinc-800 rounded-2xl p-1.5 border border-zinc-100 dark:border-zinc-700">
                       <button 
                        onClick={() => onUpdateQuantity(item.id, item.selectedColor, item.selectedSize, -1)}
                        className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.selectedColor, item.selectedSize, 1)}
                        className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Subtotal</p>
                      <p className="text-xl font-bold">৳ {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:w-96 shrink-0">
          <div className="sticky top-32 space-y-8">
            <div className="bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-[0.3em] mb-10 pb-6 border-b border-zinc-50 dark:border-zinc-800">Order Summary</h3>
              
              <div className="space-y-5 mb-10">
                <div className="flex justify-between text-xs font-medium uppercase tracking-widest text-zinc-500">
                  <span>Bag Subtotal</span>
                  <span className="text-zinc-900 dark:text-white">৳ {subtotal.toLocaleString()}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-green-600">
                    <span>Promo Discount (10%)</span>
                    <span>- ৳ {discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs font-medium uppercase tracking-widest text-zinc-500">
                  <span>Shipping</span>
                  <span className="text-zinc-900 dark:text-white">{shipping === 0 ? 'Free' : `৳ ${shipping.toLocaleString()}`}</span>
                </div>
                <div className="flex justify-between text-xs font-medium uppercase tracking-widest text-zinc-500">
                  <span>Estimated VAT (5%)</span>
                  <span className="text-zinc-900 dark:text-white">৳ {tax.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-8 border-t border-zinc-100 dark:border-zinc-800 mb-10">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Total Investment</span>
                <span className="text-3xl font-bold">৳ {total.toLocaleString()}</span>
              </div>

              <button 
                onClick={onCheckout}
                className="w-full bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[11px] shadow-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-3"
              >
                Checkout Securely <ArrowRight size={18} />
              </button>

              <div className="flex items-center justify-center gap-2 mt-8 text-zinc-400">
                <ShieldCheck size={14} />
                <span className="text-[9px] uppercase tracking-widest font-bold">Encrypted Checkout</span>
              </div>
            </div>

            {/* Promo Code */}
            <div className="bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-[2rem] border border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-3 mb-6">
                <Tag size={18} className="text-zinc-400" />
                <h4 className="text-[10px] font-bold uppercase tracking-widest">Atelier Promo Code</h4>
              </div>
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="BLACKSTONE10"
                  className="flex-1 bg-white dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-zinc-900 outline-none"
                />
                <button 
                  type="submit"
                  className="px-6 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-90"
                >
                  Apply
                </button>
              </form>
              {promoApplied && (
                <p className="text-[9px] font-bold uppercase text-green-600 mt-4 tracking-widest">10% Discount Applied Successfully</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
