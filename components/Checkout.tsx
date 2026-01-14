
import React, { useState } from 'react';
import { CartItem, DeliveryOption, PaymentMethod, OrderDetails } from '../types';
import { 
  ChevronLeft, Truck, CreditCard, ShieldCheck, CheckCircle2, 
  Smartphone, MapPin, Package, CreditCard as CardIcon, 
  ArrowRight, Edit3, ShoppingBag, Lock, Info
} from 'lucide-react';

interface CheckoutProps {
  cart: CartItem[];
  subtotal: number;
  deliveryOptions: DeliveryOption[];
  onBack: () => void;
  onComplete: (details: OrderDetails) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, subtotal, deliveryOptions, onBack, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1); // 1: Shipping, 2: Payment, 3: Review
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CARD');
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryOption>(deliveryOptions[0]);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    postalCode: '',
  });

  const total = subtotal + selectedDelivery.price;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const steps = [
    { id: 1, label: 'Shipping', icon: <MapPin size={16} /> },
    { id: 2, label: 'Payment', icon: <CardIcon size={16} /> },
    { id: 3, label: 'Review', icon: <Package size={16} /> },
  ];

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(prev => prev + 1 as any);
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onComplete({
        items: cart,
        subtotal,
        shipping: selectedDelivery.price,
        total,
        customer: { ...formData },
        paymentMethod,
        deliveryOption: selectedDelivery.name
      });
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-in fade-in duration-700">
      
      {/* Progress Bar */}
      <div className="max-w-3xl mx-auto mb-20">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-zinc-100 dark:bg-zinc-800 -translate-y-1/2 z-0" />
          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${
                  currentStep >= step.id 
                    ? 'bg-zinc-900 border-zinc-900 text-white shadow-xl' 
                    : 'bg-white border-zinc-100 text-zinc-300'
                }`}
              >
                {currentStep > step.id ? <CheckCircle2 size={18} /> : step.icon}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest mt-4 ${currentStep >= step.id ? 'text-zinc-900' : 'text-zinc-300'}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Main Content Area */}
        <div className="lg:col-span-8">
          <button 
            onClick={currentStep === 1 ? onBack : () => setCurrentStep(prev => prev - 1 as any)}
            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-900 transition-colors mb-8 group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              {currentStep === 1 ? 'Back to Bag' : 'Previous Step'}
            </span>
          </button>

          {/* STEP 1: SHIPPING */}
          {currentStep === 1 && (
            <div className="animate-in slide-in-from-left-4 duration-500 space-y-12">
              <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                <h2 className="text-3xl font-bold serif mb-8">Shipping Destination</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 col-span-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Full Name</label>
                    <input required name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="Enter your full name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="email@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Phone Number</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="+880 1XXX XXXXXX" />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Complete Address</label>
                    <textarea required name="address" value={formData.address} onChange={handleInputChange} rows={3} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none resize-none" placeholder="House #, Apartment, Area..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">City</label>
                    <select name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none appearance-none">
                      <option>Dhaka</option>
                      <option>Chittagong</option>
                      <option>Sylhet</option>
                      <option>Rajshahi</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Postal Code</label>
                    <input name="postalCode" value={formData.postalCode} onChange={handleInputChange} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="1212" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                <h2 className="text-3xl font-bold serif mb-8">Shipping Method</h2>
                <div className="space-y-4">
                  {deliveryOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedDelivery(option)}
                      className={`w-full p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${
                        selectedDelivery.id === option.id 
                          ? 'border-zinc-900 bg-zinc-50 dark:bg-zinc-800/50 shadow-lg ring-1 ring-zinc-900' 
                          : 'border-zinc-100 dark:border-zinc-800 hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedDelivery.id === option.id ? 'border-zinc-900' : 'border-zinc-200'}`}>
                          {selectedDelivery.id === option.id && <div className="w-3 h-3 rounded-full bg-zinc-900" />}
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold uppercase tracking-widest">{option.name}</p>
                          <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-1">{option.description}</p>
                        </div>
                      </div>
                      <span className="font-bold text-sm">৳ {option.price.toLocaleString()}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleNext}
                className="w-full bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[11px] shadow-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-3"
              >
                Proceed to Payment <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 2: PAYMENT */}
          {currentStep === 2 && (
            <div className="animate-in slide-in-from-right-4 duration-500 space-y-8">
              <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                <h2 className="text-3xl font-bold serif mb-8">Select Payment Method</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { id: 'CARD', label: 'Credit Card', icon: <CreditCard size={18} />, desc: 'Visa, Master, Amex' },
                    { id: 'BKASH', label: 'bKash / Nagad', icon: <Smartphone size={18} />, desc: 'Instant MFS Gateway' },
                    { id: 'COD', label: 'Cash on Delivery', icon: <Truck size={18} />, desc: 'Available in Dhaka' },
                  ].map(method => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                      className={`p-6 rounded-2xl border-2 text-left transition-all ${
                        paymentMethod === method.id 
                          ? 'border-zinc-900 bg-zinc-50 dark:bg-zinc-800/50 shadow-lg ring-1 ring-zinc-900' 
                          : 'border-zinc-100 dark:border-zinc-800 hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={paymentMethod === method.id ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'}>{method.icon}</div>
                        <span className="font-bold text-sm uppercase tracking-widest">{method.label}</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 uppercase tracking-widest">{method.desc}</p>
                    </button>
                  ))}
                </div>

                <div className="mt-12 pt-12 border-t border-zinc-50 dark:border-zinc-800">
                  {paymentMethod === 'CARD' && (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Card Number</label>
                        <input className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="XXXX XXXX XXXX XXXX" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Expiry</label>
                          <input className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="MM/YY" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">CVC</label>
                          <input className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="***" />
                        </div>
                      </div>
                    </div>
                  )}
                  {paymentMethod === 'BKASH' && (
                    <div className="text-center p-8 bg-zinc-50 dark:bg-zinc-800/30 rounded-3xl">
                      <Smartphone size={32} className="mx-auto mb-4 text-pink-500" />
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm mx-auto">
                        You will be redirected to the secure bKash gateway to complete your transaction after clicking below.
                      </p>
                    </div>
                  )}
                  {paymentMethod === 'COD' && (
                    <div className="text-center p-8 bg-zinc-50 dark:bg-zinc-800/30 rounded-3xl">
                      <Truck size={32} className="mx-auto mb-4 text-zinc-400" />
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        Cash on Delivery is available for all addresses within Dhaka Metropolitan Area.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <button 
                onClick={handleNext}
                className="w-full bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[11px] shadow-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-3"
              >
                Review Order <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 3: REVIEW */}
          {currentStep === 3 && (
            <div className="animate-in zoom-in-95 duration-500 space-y-8">
              <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                <h2 className="text-3xl font-bold serif mb-12">Final Review</h2>
                
                <div className="space-y-12">
                  <div className="flex justify-between items-start">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Shipping To</h4>
                      <p className="text-sm font-medium">{formData.name}</p>
                      <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">{formData.address}, {formData.city} {formData.postalCode}</p>
                      <p className="text-sm text-zinc-500">{formData.phone}</p>
                    </div>
                    <button onClick={() => setCurrentStep(1)} className="text-zinc-400 hover:text-zinc-900 transition-colors"><Edit3 size={18} /></button>
                  </div>

                  <div className="flex justify-between items-start">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Delivery via</h4>
                      <p className="text-sm font-medium">{selectedDelivery.name}</p>
                      <p className="text-sm text-zinc-500">{selectedDelivery.description}</p>
                    </div>
                    <button onClick={() => setCurrentStep(1)} className="text-zinc-400 hover:text-zinc-900 transition-colors"><Edit3 size={18} /></button>
                  </div>

                  <div className="flex justify-between items-start">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Payment Method</h4>
                      <p className="text-sm font-medium">{paymentMethod === 'CARD' ? 'Credit Card' : paymentMethod === 'BKASH' ? 'bKash / Nagad' : 'Cash on Delivery'}</p>
                    </div>
                    <button onClick={() => setCurrentStep(2)} className="text-zinc-400 hover:text-zinc-900 transition-colors"><Edit3 size={18} /></button>
                  </div>
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className={`w-full py-7 rounded-2xl font-bold uppercase tracking-[0.4em] text-[12px] transition-all flex items-center justify-center gap-3 ${
                  isProcessing ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed' : 'bg-zinc-900 text-white hover:opacity-90 shadow-2xl'
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-zinc-400 border-t-transparent rounded-full animate-spin" />
                    Securing Order...
                  </>
                ) : (
                  <>Place Order • ৳ {total.toLocaleString()}</>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Persistence Summary Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-32 space-y-8">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-8 pb-4 border-b border-zinc-50 dark:border-zinc-800 flex items-center gap-2">
                <ShoppingBag size={14} /> Curated Bag
              </h3>
              
              <div className="space-y-6 max-h-[300px] overflow-y-auto pr-2 scroll-hide mb-8">
                {cart.map((item, idx) => (
                  <div key={`${item.id}-${idx}`} className="flex gap-4 group">
                    <div className="w-16 h-20 bg-zinc-50 dark:bg-zinc-800 rounded-xl overflow-hidden shrink-0">
                      <img src={item.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={item.name} />
                    </div>
                    <div className="flex-1 min-w-0 py-1">
                      <p className="text-xs font-bold truncate uppercase tracking-widest">{item.name}</p>
                      <p className="text-[9px] text-zinc-400 uppercase tracking-widest mt-1">{item.selectedSize} • Qty {item.quantity}</p>
                      <p className="text-xs font-bold mt-2 text-zinc-900 dark:text-white">৳ {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-8 border-t border-zinc-100 dark:border-zinc-800">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  <span>Subtotal</span>
                  <span className="text-zinc-900 dark:text-white">৳ {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  <span>Shipping</span>
                  <span className="text-zinc-900 dark:text-white">৳ {selectedDelivery.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  <span>VAT (5%)</span>
                  <span className="text-zinc-900 dark:text-white">৳ {(subtotal * 0.05).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-end pt-4 mt-2">
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">Total</span>
                  <span className="text-2xl font-bold tracking-tight">৳ {(total + subtotal * 0.05).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="space-y-4 px-4">
              <div className="flex items-center gap-4 text-zinc-400">
                <Lock size={16} className="shrink-0" />
                <p className="text-[9px] uppercase tracking-widest font-bold leading-relaxed">
                  Every transaction is encrypted and secured by SSL certificates. We prioritize your privacy.
                </p>
              </div>
              <div className="flex items-center gap-4 text-zinc-400">
                <Info size={16} className="shrink-0" />
                <p className="text-[9px] uppercase tracking-widest font-bold leading-relaxed">
                  Need assistance? Contact our luxury concierge at +880 1234 567890.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
