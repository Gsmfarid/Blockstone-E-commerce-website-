
import React from 'react';
import { Order, Product } from '../types';
import { 
  CheckCircle2, Package, Truck, Calendar, CreditCard, 
  MapPin, ChevronRight, ShoppingBag, ArrowRight, Share2, 
  Download, ExternalLink, ShieldCheck
} from 'lucide-react';

interface OrderConfirmationProps {
  order: Order;
  recommendations: Product[];
  onContinueShopping: () => void;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ order, recommendations, onContinueShopping }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-in fade-in duration-1000">
      
      {/* Hero Success Section */}
      <div className="text-center mb-24">
        <div className="relative inline-block mb-10">
          <div className="absolute inset-0 bg-zinc-900 dark:bg-white rounded-full animate-ping opacity-20 scale-150" />
          <div className="relative w-24 h-24 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full flex items-center justify-center shadow-3xl">
            <CheckCircle2 size={48} strokeWidth={1.5} />
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold serif mb-6 tracking-tight">Order Confirmed</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
          Thank you for choosing Black Stone Fashion, <span className="text-zinc-900 dark:text-white font-bold">{order.customer.name}</span>. Your curated selection is being prepared with clinical precision.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Main Recap */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Order Identity Card */}
          <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row justify-between gap-8">
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Transaction Registry</h3>
              <div className="space-y-2">
                <p className="text-sm font-bold uppercase tracking-widest text-zinc-900 dark:text-white flex items-center gap-2">
                  <Package size={14} className="text-zinc-400" /> Order ID: #{order.id}
                </p>
                <p className="text-sm font-bold uppercase tracking-widest text-zinc-900 dark:text-white flex items-center gap-2">
                  <Calendar size={14} className="text-zinc-400" /> Placed: {order.date}
                </p>
                <p className="text-sm font-bold uppercase tracking-widest text-zinc-900 dark:text-white flex items-center gap-2">
                  <Truck size={14} className="text-zinc-400" /> Status: <span className="text-green-600">Processing</span>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="h-fit px-6 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-zinc-200 transition-all">
                <Download size={14} /> Invoice
              </button>
              <button className="h-fit px-6 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-zinc-200 transition-all">
                <Share2 size={14} /> Share
              </button>
            </div>
          </div>

          {/* Itemized List */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.3em] serif pl-4">Curated List ({order.items.length})</h3>
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="flex gap-8 p-6 bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 group hover:shadow-xl transition-all">
                  <div className="w-24 h-32 sm:w-32 sm:h-40 bg-zinc-50 dark:bg-zinc-800 rounded-2xl overflow-hidden shrink-0 shadow-sm">
                    <img src={item.image} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-1000" alt={item.name} />
                  </div>
                  <div className="flex-1 py-2 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-1">{item.brand}</p>
                        <h4 className="text-xl font-bold serif">{item.name}</h4>
                        <div className="flex gap-4 mt-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Color: {item.selectedColor}</span>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Size: {item.selectedSize}</span>
                        </div>
                      </div>
                      <p className="text-lg font-bold">৳ {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                      <span>Quantity: {item.quantity}</span>
                      <span className="flex items-center gap-1 text-zinc-900 dark:text-white">Ready for Dispatch <ChevronRight size={12} /></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logistics Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-50 dark:bg-zinc-900/50 p-10 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-8 flex items-center gap-2">
                <MapPin size={14} /> Shipping Point
              </h4>
              <div className="space-y-4">
                <p className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-widest">{order.customer.name}</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-[200px]">
                  {order.customer.address}<br />
                  {order.customer.city} {order.customer.postalCode}<br />
                  Bangladesh
                </p>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pt-2">Phone: {order.customer.phone}</p>
              </div>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-900/50 p-10 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-8 flex items-center gap-2">
                <CreditCard size={14} /> Payment Registry
              </h4>
              <div className="space-y-4">
                <p className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-widest">
                  {order.paymentMethod === 'CARD' ? 'Visa •••• 4242' : order.paymentMethod === 'BKASH' ? 'bKash MFS' : 'Cash on Delivery'}
                </p>
                <div className="flex items-center gap-2 text-green-600 text-[10px] font-bold uppercase tracking-widest">
                  <CheckCircle2 size={14} /> Payment {order.paymentMethod === 'COD' ? 'Pending Arrival' : 'Captured Successfully'}
                </div>
                <p className="text-xs text-zinc-400 font-light italic pt-4">A digital receipt has been sent to {order.customer.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Summary & Upsell */}
        <div className="lg:col-span-4 space-y-8">
          <div className="sticky top-32 space-y-8">
            <div className="bg-zinc-900 text-white p-12 rounded-[3rem] shadow-3xl">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-12 border-b border-zinc-800 pb-6">Final Statement</h3>
              <div className="space-y-6 mb-12">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  <span>Bag Items</span>
                  <span>৳ {order.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  <span>Elite Delivery</span>
                  <span>৳ {order.shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  <span>VAT (5%)</span>
                  <span>৳ {(order.subtotal * 0.05).toLocaleString()}</span>
                </div>
              </div>
              <div className="flex justify-between items-end mb-12">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">Total Investment</span>
                <span className="text-4xl font-bold tracking-tighter">৳ {order.total.toLocaleString()}</span>
              </div>
              
              <div className="space-y-4">
                <button className="w-full bg-white text-zinc-900 py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[11px] hover:bg-zinc-200 transition-all flex items-center justify-center gap-3">
                  Track Progress <ExternalLink size={16} />
                </button>
                <button 
                  onClick={onContinueShopping}
                  className="w-full border-2 border-zinc-800 text-zinc-400 py-5 rounded-2xl font-bold uppercase tracking-[0.3em] text-[10px] hover:text-white hover:border-zinc-700 transition-all"
                >
                  Continue Shopping
                </button>
              </div>
              
              <div className="mt-10 flex items-center justify-center gap-2 text-zinc-500">
                <ShieldCheck size={14} />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Authentic Selection Guaranteed</span>
              </div>
            </div>

            {/* Newsletter/Action Box */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 text-center">
               <h4 className="text-sm font-bold uppercase tracking-widest mb-2 serif">Join the Elite Club</h4>
               <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-6 leading-relaxed">Early access to winter collections and atelier private sales.</p>
               <div className="flex gap-2">
                 <input className="flex-1 bg-zinc-50 dark:bg-zinc-800 rounded-xl px-4 text-xs outline-none border-none" placeholder="Email Address" />
                 <button className="p-3 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white rounded-xl"><ArrowRight size={14} /></button>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended for You Section */}
      {recommendations.length > 0 && (
        <div className="mt-48 pt-24 border-t border-zinc-50 dark:border-zinc-800">
           <div className="flex justify-between items-end mb-16">
             <div>
               <h2 className="text-4xl font-bold serif mb-2">Enhance Your Look</h2>
               <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Suggested pairings for your curated order</p>
             </div>
             <button onClick={onContinueShopping} className="text-[10px] font-bold uppercase tracking-widest border-b-2 border-zinc-900 pb-1">Shop Collections</button>
           </div>
           
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
             {recommendations.map(product => (
               <div key={product.id} className="group cursor-pointer" onClick={onContinueShopping}>
                 <div className="relative aspect-[3/4] bg-zinc-100 dark:bg-zinc-900 rounded-[2rem] overflow-hidden mb-6">
                    <img src={product.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" alt={product.name} />
                    <button className="absolute bottom-6 right-6 p-4 bg-white/95 backdrop-blur shadow-2xl rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                      <ShoppingBag size={16} className="text-zinc-900" />
                    </button>
                 </div>
                 <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-1">{product.brand}</p>
                 <h4 className="text-sm font-bold uppercase tracking-widest mb-2">{product.name}</h4>
                 <p className="text-xs font-bold">৳ {product.price.toLocaleString()}</p>
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default OrderConfirmation;
