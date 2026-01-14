
import React, { useState, useEffect, useRef } from 'react';
import { Product, Review, CartItem } from '../types';
import { 
  X, Star, ShoppingBag, Send, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, 
  Ruler, ShieldCheck, Truck, RefreshCcw, Share2, Heart, Copy, Check, MessageCircle,
  Play, RotateCcw, AlertTriangle, BadgeCheck, Camera, Package
} from 'lucide-react';
import { PRODUCTS } from '../constants';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (p: any, q: number) => void;
  onAddReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart, onAddReview }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'DESCRIPTION' | 'SPECS' | 'SHIPPING' | 'REVIEWS'>('DESCRIPTION');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'GALLERY' | 'VIDEO' | '360'>('GALLERY');

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const images = product.images || [product.image];
  const averageRating = product.reviews && product.reviews.length > 0
    ? product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length
    : 0;

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddToCart = () => {
    const cartProduct = {
      ...product,
      selectedSize,
      selectedColor
    };
    onAddToCart(cartProduct, quantity);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // In a real app, this would redirect to checkout immediately
  };

  // Recommendations logic (simple mock)
  const recommendations = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="fixed inset-0 z-[160] flex items-center justify-center p-0 sm:p-4 overflow-hidden">
      <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative bg-white dark:bg-zinc-950 w-full max-w-7xl h-full sm:h-[95vh] sm:rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-500">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-[180] p-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur shadow-xl rounded-full hover:bg-zinc-900 hover:text-white transition-all scale-75 sm:scale-100"
        >
          <X size={24} />
        </button>

        {/* Media Section */}
        <div className="w-full md:w-[60%] h-[50vh] md:h-full bg-zinc-50 dark:bg-zinc-900 relative group overflow-hidden flex flex-col">
          
          <div className="flex-1 relative overflow-hidden">
            {viewMode === 'GALLERY' && (
              <div 
                className="w-full h-full cursor-zoom-in relative"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
              >
                <img 
                  ref={imageRef}
                  src={images[currentImageIndex]} 
                  className={`w-full h-full object-cover transition-transform duration-300 ${isZoomed ? 'scale-[2.5]' : 'scale-100'}`}
                  style={isZoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}}
                  alt={product.name}
                />
                
                {/* Labels Overlay */}
                <div className="absolute top-8 left-8 flex flex-col gap-2 z-10">
                  {product.isNew && (
                    <span className="bg-zinc-900 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">New Arrival</span>
                  )}
                  {discountPercent > 0 && (
                    <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">Save {discountPercent}%</span>
                  )}
                </div>
              </div>
            )}

            {viewMode === 'VIDEO' && (
              <div className="w-full h-full bg-black flex items-center justify-center">
                <video src={product.videoUrl} controls autoPlay className="max-w-full max-h-full" />
              </div>
            )}

            {viewMode === '360' && (
              <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center space-y-4">
                <div className="w-24 h-24 bg-zinc-200 dark:bg-zinc-800 rounded-full flex items-center justify-center animate-spin-slow">
                  <RotateCcw size={48} className="text-zinc-400" />
                </div>
                <h3 className="text-xl font-bold serif">Interactive 360° View</h3>
                <p className="text-zinc-500 text-sm max-w-xs">Drag left or right to inspect the craftsmanship from every angle.</p>
                <div className="flex gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-4 py-2 rounded-full">
                   <ChevronLeft size={12} /> Slide to Rotate <ChevronRight size={12} />
                </div>
              </div>
            )}
          </div>

          {/* Media Switcher & Thumbnails */}
          <div className="p-8 border-t border-zinc-100 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 backdrop-blur flex items-center gap-8 overflow-x-auto scroll-hide">
            <div className="flex gap-2">
              <button 
                onClick={() => setViewMode('GALLERY')}
                className={`p-3 rounded-xl transition-all ${viewMode === 'GALLERY' ? 'bg-zinc-900 text-white' : 'bg-white dark:bg-zinc-900 text-zinc-400 hover:text-zinc-900'}`}
              >
                <Camera size={20} />
              </button>
              {product.videoUrl && (
                <button 
                  onClick={() => setViewMode('VIDEO')}
                  className={`p-3 rounded-xl transition-all ${viewMode === 'VIDEO' ? 'bg-zinc-900 text-white' : 'bg-white dark:bg-zinc-900 text-zinc-400 hover:text-zinc-900'}`}
                >
                  <Play size={20} />
                </button>
              )}
              <button 
                onClick={() => setViewMode('360')}
                className={`p-3 rounded-xl transition-all ${viewMode === '360' ? 'bg-zinc-900 text-white' : 'bg-white dark:bg-zinc-900 text-zinc-400 hover:text-zinc-900'}`}
              >
                <RotateCcw size={20} />
              </button>
            </div>
            
            <div className="h-12 w-[1px] bg-zinc-200 dark:bg-zinc-800" />

            <div className="flex gap-3">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => { setViewMode('GALLERY'); setCurrentImageIndex(idx); }}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${currentImageIndex === idx && viewMode === 'GALLERY' ? 'border-zinc-900 scale-105 shadow-md' : 'border-transparent opacity-50 grayscale hover:opacity-100'}`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div ref={scrollContainerRef} className="w-full md:w-[40%] h-full flex flex-col bg-white dark:bg-zinc-950">
          <div className="flex-1 overflow-y-auto p-8 md:p-12 scroll-hide">
            
            {/* Header Info */}
            <div className="mb-10">
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">{product.brand}</p>
                  <h2 className="text-4xl font-bold text-zinc-900 dark:text-white serif leading-tight">{product.name}</h2>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">SKU: {product.sku}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold">৳ {product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-zinc-400 line-through">৳ {product.originalPrice.toLocaleString()}</span>
                    )}
                  </div>
                  <p className="text-[8px] text-zinc-400 uppercase tracking-widest font-bold">Inc. all taxes</p>
                </div>
              </div>

              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={14} fill={s <= Math.round(averageRating) ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">({product.reviews?.length || 0} reviews)</span>
                </div>
                <div className="h-4 w-[1px] bg-zinc-100" />
                <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${product.stock > 0 ? (product.stock < 5 ? 'text-amber-500' : 'text-green-500') : 'text-red-500'}`}>
                  {product.stock > 0 ? (
                    <>
                      {product.stock < 5 ? <AlertTriangle size={12} /> : <div className="w-1.5 h-1.5 rounded-full bg-green-500" />}
                      {product.stock < 5 ? `Only ${product.stock} pieces left` : 'In Stock'}
                    </>
                  ) : 'Sold Out'}
                </div>
              </div>
            </div>

            {/* Selectors */}
            <div className="space-y-8 mb-12">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Select Color</label>
                  <span className="text-[10px] font-bold text-zinc-900 dark:text-white uppercase tracking-widest">{selectedColor}</span>
                </div>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <button 
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === color ? 'border-zinc-900 scale-110 shadow-lg' : 'border-zinc-100 dark:border-zinc-800'}`}
                      style={{ backgroundColor: color.toLowerCase().replace(' ', '') }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Select Size</label>
                  <button className="text-[10px] font-bold text-zinc-400 hover:text-zinc-900 flex items-center gap-1 uppercase tracking-widest">
                    <Ruler size={12} /> Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-xl text-[10px] font-bold border-2 uppercase tracking-widest transition-all ${selectedSize === size ? 'bg-zinc-900 text-white border-zinc-900 shadow-xl' : 'bg-white dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800 text-zinc-400 hover:border-zinc-400'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Quantity</label>
                <div className="flex items-center border-2 border-zinc-100 dark:border-zinc-800 rounded-2xl w-fit px-4 py-2 bg-zinc-50 dark:bg-zinc-900">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2 hover:opacity-50 transition-opacity text-xl font-light">-</button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(10, q + 1))} className="p-2 hover:opacity-50 transition-opacity text-xl font-light">+</button>
                </div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col gap-4 mb-12">
              <div className="flex gap-3">
                <button 
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 py-6 px-8 rounded-[1.5rem] font-bold uppercase tracking-[0.3em] text-[11px] flex items-center justify-center gap-3 transition-all ${product.stock === 0 ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed' : 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-2xl active:scale-95'}`}
                >
                  <ShoppingBag size={18} /> Add to Bag
                </button>
                <button className="p-6 rounded-[1.5rem] border-2 border-zinc-100 dark:border-zinc-800 text-zinc-400 hover:text-red-500 hover:border-red-50 transition-all active:scale-90">
                  <Heart size={20} />
                </button>
              </div>
              <button 
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className={`w-full py-6 rounded-[1.5rem] font-bold uppercase tracking-[0.3em] text-[11px] border-2 transition-all ${product.stock === 0 ? 'bg-zinc-50 text-zinc-300 cursor-not-allowed' : 'border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white active:scale-95'}`}
              >
                Instant Checkout
              </button>
            </div>

            {/* Share & Actions */}
            <div className="flex items-center justify-between pb-12 border-b border-zinc-50 dark:border-zinc-900">
               <div className="relative">
                 <button 
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition-colors"
                >
                  <Share2 size={16} /> Share Piece
                </button>
                {showShareMenu && (
                  <div className="absolute bottom-full left-0 mb-4 w-64 bg-white dark:bg-zinc-900 shadow-2xl rounded-2xl border border-zinc-100 dark:border-zinc-800 p-4 animate-in slide-in-from-bottom-2 duration-300 z-50">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4 border-b pb-2">Spread the style</h4>
                    <div className="space-y-2">
                      <button onClick={copyLink} className="w-full flex items-center justify-between text-xs p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl transition-all">
                        <span className="flex items-center gap-3"><Copy size={14} /> Copy Link</span>
                        {copied ? <Check size={14} className="text-green-500" /> : <ChevronRight size={14} />}
                      </button>
                      <a href={`https://wa.me/?text=Check out this ${product.name} at Black Stone Fashion!`} target="_blank" className="w-full flex items-center justify-between text-xs p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl transition-all">
                        <span className="flex items-center gap-3 text-green-600"><MessageCircle size={14} /> WhatsApp</span>
                        <ChevronRight size={14} />
                      </a>
                    </div>
                  </div>
                )}
               </div>
               <button className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition-colors">Add to Compare</button>
            </div>

            {/* Detailed Tabs */}
            <div className="mt-12">
              <div className="flex gap-8 mb-8 border-b border-zinc-50 dark:border-zinc-900 scroll-hide overflow-x-auto">
                {['DESCRIPTION', 'SPECS', 'SHIPPING', 'REVIEWS'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`pb-4 text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-all border-b-2 ${activeTab === tab ? 'border-zinc-900 text-zinc-900' : 'border-transparent text-zinc-400'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="min-h-[200px] animate-in fade-in duration-500">
                {activeTab === 'DESCRIPTION' && (
                  <div className="space-y-6">
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed font-light italic border-l-2 border-zinc-100 dark:border-zinc-800 pl-6">
                      {product.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl flex items-center gap-4">
                        <ShieldCheck size={24} className="text-zinc-300" />
                        <div>
                          <h5 className="text-[10px] font-bold uppercase tracking-widest">Quality Guaranteed</h5>
                          <p className="text-[9px] text-zinc-400">Authentic materials only</p>
                        </div>
                      </div>
                      <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl flex items-center gap-4">
                        <Package size={24} className="text-zinc-300" />
                        <div>
                          <h5 className="text-[10px] font-bold uppercase tracking-widest">Premium Package</h5>
                          <p className="text-[9px] text-zinc-400">Eco-friendly signature box</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'SPECS' && (
                  <div className="space-y-4">
                    {product.specs.map((s, i) => (
                      <div key={i} className="flex justify-between py-3 border-b border-zinc-50 dark:border-zinc-900 last:border-none">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{s.label}</span>
                        <span className="text-xs font-medium">{s.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'SHIPPING' && (
                  <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                      <Truck className="text-zinc-300 mt-1" size={20} />
                      <div>
                        <h5 className="text-sm font-bold uppercase tracking-widest mb-1">Elite Courier Delivery</h5>
                        <p className="text-xs text-zinc-500 leading-relaxed">Free delivery in Dhaka within 24-48 hours. Outside Dhaka takes 3-5 business days via SA Paribahan or Sundarban.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <RefreshCcw className="text-zinc-300 mt-1" size={20} />
                      <div>
                        <h5 className="text-sm font-bold uppercase tracking-widest mb-1">Seamless Returns</h5>
                        <p className="text-xs text-zinc-500 leading-relaxed">We offer a 7-day no-questions-asked return policy for unused items with original tags and packaging.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'REVIEWS' && (
                  <div className="space-y-12">
                    {/* Review Summary */}
                    <div className="flex flex-col sm:flex-row gap-8 items-center bg-zinc-50 dark:bg-zinc-900 p-8 rounded-3xl">
                      <div className="text-center">
                        <p className="text-5xl font-bold serif mb-2">{averageRating.toFixed(1)}</p>
                        <div className="flex text-amber-500 justify-center mb-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={14} fill={s <= Math.round(averageRating) ? "currentColor" : "none"} />
                          ))}
                        </div>
                        <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-zinc-400">Total Score</p>
                      </div>
                      <div className="flex-1 space-y-2 w-full">
                        {[5, 4, 3, 2, 1].map(star => (
                          <div key={star} className="flex items-center gap-3">
                            <span className="text-[10px] font-bold w-2">{star}</span>
                            <div className="flex-1 h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                              <div className="h-full bg-zinc-900 dark:bg-white" style={{ width: star === 5 ? '80%' : star === 4 ? '15%' : '5%' }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-8">
                      {product.reviews && product.reviews.length > 0 ? (
                        product.reviews.map(review => (
                          <div key={review.id} className="group border-b border-zinc-50 dark:border-zinc-900 pb-8 last:border-none">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center font-bold text-zinc-400">{review.userName[0]}</div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h5 className="text-xs font-bold uppercase tracking-widest">{review.userName}</h5>
                                    {review.isVerified && (
                                      <span className="flex items-center gap-1 text-[8px] font-bold text-green-500 uppercase tracking-widest">
                                        <BadgeCheck size={10} /> Verified Purchase
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[9px] text-zinc-400 uppercase tracking-widest font-bold">{review.date}</p>
                                </div>
                              </div>
                              <div className="flex text-amber-500">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <Star key={s} size={10} fill={s <= review.rating ? "currentColor" : "none"} />
                                ))}
                              </div>
                            </div>
                            <p className="text-sm text-zinc-500 font-light leading-relaxed italic mb-4">"{review.comment}"</p>
                            {review.images && (
                              <div className="flex gap-2">
                                {review.images.map((img, i) => (
                                  <div key={i} className="w-16 h-16 rounded-lg overflow-hidden border border-zinc-100">
                                    <img src={img} className="w-full h-full object-cover" />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-12">
                          <p className="text-xs text-zinc-400 italic">No testimonials yet. Be the first to share your experience.</p>
                          <button className="mt-4 text-[10px] font-bold uppercase tracking-widest border-b border-zinc-900 pb-1">Write a Review</button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Recommendations Section */}
            <div className="mt-24 pt-12 border-t border-zinc-50 dark:border-zinc-900">
               <h3 className="text-sm font-bold uppercase tracking-[0.3em] mb-12 text-center serif">You May Also Like</h3>
               <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                 {recommendations.map(p => (
                   <div key={p.id} className="group cursor-pointer">
                     <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 mb-4">
                        <img src={p.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <button className="absolute bottom-4 right-4 p-3 bg-white/90 backdrop-blur shadow-xl rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                          <ShoppingBag size={14} />
                        </button>
                     </div>
                     <h4 className="text-[10px] font-bold uppercase tracking-widest truncate">{p.name}</h4>
                     <p className="text-xs font-bold mt-1">৳ {p.price.toLocaleString()}</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>
          
          {/* Bottom Floating Bar for Mobile (Optional, but included logic for better mobile UX) */}
          <div className="p-6 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800 flex md:hidden items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
             <div>
               <p className="text-sm font-bold">৳ {product.price.toLocaleString()}</p>
               <p className="text-[8px] text-zinc-400 uppercase font-bold tracking-widest">Unit Price</p>
             </div>
             <button 
                onClick={handleAddToCart}
                className="bg-zinc-900 text-white px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] shadow-xl"
              >
                Add to Bag
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
