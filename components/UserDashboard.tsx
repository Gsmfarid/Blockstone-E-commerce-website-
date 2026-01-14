
import React, { useState } from 'react';
import { User, Order, Product, Address } from '../types';
import { 
  User as UserIcon, Package, Heart, MapPin, Settings, 
  LogOut, ChevronRight, Star, Clock, CheckCircle2, 
  Truck, ArrowRight, Plus, Edit3, Trash2, ShieldCheck, 
  Gem, Wallet, CreditCard, ExternalLink
} from 'lucide-react';

interface UserDashboardProps {
  user: User;
  orders: Order[];
  wishlist: Product[];
  onUpdateUser: (user: User) => void;
  onLogout: () => void;
  onMoveToBag: (p: Product) => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ 
  user, 
  orders, 
  wishlist, 
  onUpdateUser, 
  onLogout,
  onMoveToBag 
}) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'ORDERS' | 'WISHLIST' | 'ADDRESSES' | 'SETTINGS'>('OVERVIEW');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || ''
  });

  const loyaltyTier = user.loyaltyPoints > 5000 ? 'ONYX' : user.loyaltyPoints > 2000 ? 'GOLD' : 'SILVER';
  const recentOrders = orders.slice(0, 3);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ ...user, ...profileForm });
    setIsEditingProfile(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-in fade-in duration-1000">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Navigation Sidebar */}
        <aside className="lg:w-80 shrink-0 space-y-8">
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm text-center">
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full flex items-center justify-center text-3xl font-bold serif">
                {user.name[0]}
              </div>
              <div className={`absolute bottom-0 right-0 w-8 h-8 rounded-full border-4 border-white dark:border-zinc-900 flex items-center justify-center ${
                loyaltyTier === 'ONYX' ? 'bg-zinc-900 text-white' : loyaltyTier === 'GOLD' ? 'bg-amber-500 text-white' : 'bg-zinc-400 text-white'
              }`}>
                <Gem size={14} />
              </div>
            </div>
            <h3 className="text-xl font-bold serif">{user.name}</h3>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mt-1">{loyaltyTier} MEMBER</p>
            
            <div className="mt-8 pt-8 border-t border-zinc-50 dark:border-zinc-800 space-y-2">
              {[
                { id: 'OVERVIEW', icon: UserIcon, label: 'Concierge' },
                { id: 'ORDERS', icon: Package, label: 'Order History' },
                { id: 'WISHLIST', icon: Heart, label: 'Curated Wishlist' },
                { id: 'ADDRESSES', icon: MapPin, label: 'Saved Addresses' },
                { id: 'SETTINGS', icon: Settings, label: 'Preferences' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl transition-all text-[10px] font-bold uppercase tracking-widest ${
                    activeTab === tab.id 
                      ? 'bg-zinc-900 text-white shadow-xl translate-x-2' 
                      : 'text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <tab.icon size={16} /> {tab.label}
                </button>
              ))}
              <button 
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 transition-all mt-4"
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
             <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
             <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-4">Elite Balance</h4>
             <div className="flex items-end gap-3 mb-6">
               <span className="text-4xl font-bold">{user.loyaltyPoints}</span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 pb-1.5">Points</span>
             </div>
             <p className="text-[9px] text-zinc-400 uppercase tracking-widest leading-relaxed mb-6">
               You are {2000 - (user.loyaltyPoints % 2000)} points away from your next luxury reward.
             </p>
             <button className="w-full bg-white text-zinc-900 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
               Redeem Points
             </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'OVERVIEW' && (
            <div className="space-y-12 animate-in slide-in-from-right-8 duration-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Total Curations', value: orders.length, icon: ShoppingBag },
                  { label: 'Wishlist Items', value: wishlist.length, icon: Heart },
                  { label: 'Avg. Investment', value: '৳ 14,500', icon: Wallet }
                ].map((stat, i) => (stat.label === 'Total Curations' || stat.label === 'Wishlist Items' ? (
                  <div key={i} className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                    <stat.icon size={20} className="text-zinc-400 mb-4" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                ) : null))}
              </div>

              <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-3xl font-bold serif mb-2">Active Curations</h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Track your current orders</p>
                  </div>
                  <button onClick={() => setActiveTab('ORDERS')} className="text-[10px] font-bold uppercase tracking-widest border-b border-zinc-900 pb-1">View All</button>
                </div>

                <div className="space-y-6">
                  {recentOrders.length > 0 ? (
                    recentOrders.map(order => (
                      <div key={order.id} className="group p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-3xl border border-transparent hover:border-zinc-200 transition-all flex flex-wrap items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-20 bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm">
                            <img src={order.items[0].image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Order #{order.id}</p>
                            <h4 className="text-sm font-bold uppercase tracking-widest">{order.items[0].name} {order.items.length > 1 && `+ ${order.items.length - 1} more`}</h4>
                            <div className="flex items-center gap-2 mt-2">
                              <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest ${
                                order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                              }`}>{order.status}</span>
                              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{order.date}</span>
                            </div>
                          </div>
                        </div>
                        <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-white dark:bg-zinc-900 px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all">
                          Track Progress <ExternalLink size={14} />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-zinc-400 italic font-light">
                      No active orders found. Begin your journey with a new piece.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'ORDERS' && (
            <div className="space-y-8 animate-in slide-in-from-right-8 duration-700">
               <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-4xl font-bold serif mb-2">Order Archive</h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Your collection history</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {orders.map(order => (
                    <div key={order.id} className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-8">
                       <div className="flex flex-col md:flex-row justify-between gap-6 pb-8 border-b border-zinc-50 dark:border-zinc-800">
                         <div className="flex gap-12">
                            <div className="space-y-1">
                              <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">Order Placed</p>
                              <p className="text-xs font-bold uppercase tracking-widest">{order.date}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">Total Investment</p>
                              <p className="text-xs font-bold uppercase tracking-widest">৳ {order.total.toLocaleString()}</p>
                            </div>
                         </div>
                         <div className="space-y-1 md:text-right">
                            <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">Transaction ID</p>
                            <p className="text-xs font-bold uppercase tracking-widest">#BSF-{order.id}</p>
                         </div>
                       </div>

                       <div className="space-y-6">
                         {order.items.map((item, idx) => (
                           <div key={idx} className="flex gap-6 items-center">
                              <div className="w-20 h-24 bg-zinc-50 dark:bg-zinc-800 rounded-2xl overflow-hidden shrink-0">
                                <img src={item.image} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h5 className="text-sm font-bold uppercase tracking-widest truncate">{item.name}</h5>
                                <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-1">{item.selectedColor} • {item.selectedSize}</p>
                                <div className="flex items-center gap-4 mt-4">
                                  <button className="text-[10px] font-bold uppercase tracking-widest text-zinc-900 dark:text-white border-b border-zinc-900">Write Review</button>
                                  <button className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900">Buy Again</button>
                                </div>
                              </div>
                              <div className={`px-4 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest ${
                                order.status === 'DELIVERED' ? 'bg-green-50 text-green-600' : 'bg-zinc-50 text-zinc-400'
                              }`}>
                                {order.status}
                              </div>
                           </div>
                         ))}
                       </div>
                    </div>
                  ))}
                </div>
            </div>
          )}

          {/* WISHLIST TAB */}
          {activeTab === 'WISHLIST' && (
            <div className="animate-in slide-in-from-right-8 duration-700">
               <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-4xl font-bold serif mb-2">Curated Wishlist</h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">{wishlist.length} Items awaiting your decision</p>
                  </div>
                </div>

                {wishlist.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {wishlist.map(product => (
                      <div key={product.id} className="group relative bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 p-4 transition-all hover:shadow-2xl">
                        <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-800 mb-6">
                          <img src={product.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                        </div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-1 truncate">{product.name}</h4>
                        <p className="text-xs font-bold mb-6">৳ {product.price.toLocaleString()}</p>
                        <button 
                          onClick={() => onMoveToBag(product)}
                          className="w-full py-4 bg-zinc-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-zinc-800"
                        >
                          <ShoppingBag size={14} /> Move to Bag
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-32 text-center">
                    <Heart size={48} className="mx-auto text-zinc-100 mb-6" strokeWidth={1} />
                    <p className="text-zinc-400 italic font-light">Your wishlist is ready for new inspirations.</p>
                  </div>
                )}
            </div>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'ADDRESSES' && (
            <div className="space-y-8 animate-in slide-in-from-right-8 duration-700">
               <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-4xl font-bold serif mb-2">Delivery Registry</h2>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Manage your shipping destinations</p>
                  </div>
                  <button className="bg-zinc-900 text-white px-8 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-zinc-800">
                    <Plus size={16} /> New Address
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {user.addresses.map(address => (
                    <div key={address.id} className={`p-10 rounded-[2.5rem] border-2 transition-all ${
                      address.isDefault ? 'bg-zinc-50 dark:bg-zinc-900 border-zinc-900' : 'bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800'
                    }`}>
                      <div className="flex justify-between items-start mb-8">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest">{address.label}</p>
                          {address.isDefault && <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest bg-white dark:bg-zinc-800 px-2 py-1 rounded-full mt-2 inline-block">Default Destination</span>}
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 text-zinc-400 hover:text-zinc-900"><Edit3 size={16} /></button>
                          {!address.isDefault && <button className="p-2 text-zinc-400 hover:text-red-500"><Trash2 size={16} /></button>}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-bold uppercase tracking-widest text-zinc-900 dark:text-white">{address.name}</p>
                        <p className="text-sm text-zinc-500 leading-relaxed font-light">{address.address}, {address.city} {address.postalCode}</p>
                        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest pt-4">{address.phone}</p>
                      </div>
                    </div>
                  ))}
                </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'SETTINGS' && (
            <div className="space-y-12 animate-in slide-in-from-right-8 duration-700">
              <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                <div className="flex justify-between items-start mb-12">
                   <h2 className="text-3xl font-bold serif">Profile Identity</h2>
                   {!isEditingProfile && (
                     <button 
                      onClick={() => setIsEditingProfile(true)}
                      className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 text-zinc-400 hover:text-zinc-900"
                    >
                      <Edit3 size={14} /> Update Details
                    </button>
                   )}
                </div>

                <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Legal Name</label>
                    <input 
                      disabled={!isEditingProfile}
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm font-medium focus:ring-1 focus:ring-zinc-900 outline-none disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
                    <input 
                      disabled={!isEditingProfile}
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm font-medium focus:ring-1 focus:ring-zinc-900 outline-none disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Phone Connection</label>
                    <input 
                      disabled={!isEditingProfile}
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm font-medium focus:ring-1 focus:ring-zinc-900 outline-none disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Account Security</label>
                    <button type="button" className="w-full bg-zinc-50 dark:bg-zinc-800 rounded-xl px-5 py-4 text-sm font-bold uppercase tracking-widest text-zinc-400 text-left hover:text-zinc-900 transition-colors">
                      Change Security Code
                    </button>
                  </div>

                  {isEditingProfile && (
                    <div className="col-span-2 flex gap-4 pt-4">
                      <button type="submit" className="bg-zinc-900 text-white px-12 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                        Save Identity
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setIsEditingProfile(false)}
                        className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 px-12 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest text-zinc-400"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </form>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                 <h2 className="text-3xl font-bold serif mb-12">Luxury Experience</h2>
                 <div className="space-y-8">
                    {[
                      { label: 'Newsletter Subscription', desc: 'Receive exclusive access to winter collections.', status: true },
                      { label: 'Style Advisor Alerts', desc: 'AI suggestions based on your profile.', status: true },
                      { label: 'Concierge Messages', desc: 'Direct updates on your order status.', status: false }
                    ].map((pref, idx) => (
                      <div key={idx} className="flex items-center justify-between pb-6 border-b border-zinc-50 dark:border-zinc-800 last:border-none">
                        <div>
                          <p className="text-sm font-bold uppercase tracking-widest">{pref.label}</p>
                          <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-1">{pref.desc}</p>
                        </div>
                        <div className={`w-12 h-6 rounded-full relative transition-all ${pref.status ? 'bg-zinc-900' : 'bg-zinc-200'}`}>
                          <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${pref.status ? 'right-1' : 'left-1'}`} />
                        </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="bg-red-50 dark:bg-red-900/10 p-12 rounded-[3rem] border border-red-100 dark:border-red-900/30">
                 <h2 className="text-xl font-bold text-red-900 dark:text-red-400 serif mb-4">Security Zone</h2>
                 <p className="text-sm text-red-700 dark:text-red-300 leading-relaxed mb-8">
                   Once your account is terminated, all your order history, loyalty points, and curated preferences will be permanently erased.
                 </p>
                 <button className="text-[10px] font-bold uppercase tracking-widest text-red-500 border-b border-red-500 pb-1">
                   Terminate Account Permanentely
                 </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ShoppingBag = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

export default UserDashboard;
