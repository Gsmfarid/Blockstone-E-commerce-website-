
import React, { useState } from 'react';
import { 
  Product, Order, OrderStatus, User, Category, Coupon, Brand
} from '../types';
import { 
  LayoutDashboard, ShoppingBag, ListOrdered, Users, Settings, Plus, 
  DollarSign, Clock, Search, Edit3, Trash2, 
  Tag, BarChart3, Image as ImageIcon,
  ShieldCheck, CreditCard, ChevronRight, Download, Printer,
  Layers, Package, Globe, Activity,
  X, Filter, Diamond, Gem
} from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (p: Product) => void;
  onUpdateProduct: (p: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: OrderStatus) => void;
}

type AdminTab = 
  | 'DASHBOARD' | 'PRODUCTS' | 'CATEGORIES' | 'BRANDS' | 'ORDERS' 
  | 'CUSTOMERS' | 'PAYMENTS' | 'SHIPPING' | 'MARKETING' 
  | 'REPORTS' | 'CMS' | 'SETTINGS' | 'STAFF';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  products, orders, onAddProduct, onDeleteProduct, onUpdateOrderStatus 
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('DASHBOARD');
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isAddingBrand, setIsAddingBrand] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Initial Brands state
  const [brands, setBrands] = useState<Brand[]>([
    { id: 'b1', name: 'Black Stone Elite', origin: 'Italy', description: 'Premium tailoring and velvet' },
    { id: 'b2', name: 'Black Stone Raw', origin: 'USA', description: 'Rugged luxury and leather' },
    { id: 'b3', name: 'Black Stone Privé', origin: 'France', description: 'Exclusive silk and evening wear' },
  ]);

  const [newBrandForm, setNewBrandForm] = useState<Omit<Brand, 'id'>>({
    name: '', origin: '', description: ''
  });

  const [staffList] = useState<User[]>([
    { id: 's1', name: 'Zayan Ahmed', email: 'zayan@blackstone.com', role: 'ADMIN', loyaltyPoints: 0, addresses: [], status: 'ACTIVE', joinedDate: 'Jan 2024' },
    { id: 's2', name: 'Mahrin Khan', email: 'mahrin@blackstone.com', role: 'MANAGER', loyaltyPoints: 0, addresses: [], status: 'ACTIVE', joinedDate: 'Feb 2024' },
    { id: 's3', name: 'Arif Iqbal', email: 'arif@blackstone.com', role: 'EDITOR', loyaltyPoints: 0, addresses: [], status: 'ACTIVE', joinedDate: 'Mar 2024' },
  ]);

  const handleAddBrand = (e: React.FormEvent) => {
    e.preventDefault();
    if (newBrandForm.name.trim()) {
      const brand: Brand = { ...newBrandForm, id: `br-${Date.now()}` };
      setBrands([...brands, brand]);
      setNewBrandForm({ name: '', origin: '', description: '' });
      setIsAddingBrand(false);
    }
  };

  const handleDeleteBrand = (id: string) => {
    setBrands(brands.filter(b => b.id !== id));
  };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to extract form and call onAddProduct
    setIsAddingProduct(false);
  };

  const sidebarItems = [
    { id: 'DASHBOARD', icon: LayoutDashboard, label: 'Analytics' },
    { id: 'PRODUCTS', icon: ShoppingBag, label: 'Inventory' },
    { id: 'CATEGORIES', icon: Layers, label: 'Categories' },
    { id: 'BRANDS', icon: Diamond, label: 'Brands' },
    { id: 'ORDERS', icon: ListOrdered, label: 'Orders' },
    { id: 'CUSTOMERS', icon: Users, label: 'Customers' },
    { id: 'STAFF', icon: ShieldCheck, label: 'Admin Staff' },
    { id: 'SETTINGS', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen flex bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Sidebar */}
      <div className="w-72 bg-zinc-900 text-white flex flex-col fixed h-full z-40">
        <div className="p-8 border-b border-zinc-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <Package className="text-zinc-900" size={18} />
          </div>
          <h2 className="text-lg font-bold uppercase tracking-tighter serif">Black Stone <span className="font-light text-zinc-500">CMS</span></h2>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto scroll-hide">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AdminTab)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-[10px] uppercase tracking-widest font-bold ${
                activeTab === item.id 
                  ? 'bg-white text-zinc-900 shadow-xl' 
                  : 'text-zinc-500 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <item.icon size={16} /> {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-72 p-12 overflow-x-hidden">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-bold serif uppercase tracking-tight mb-2">
              {sidebarItems.find(i => i.id === activeTab)?.label}
            </h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Atelier Control / {activeTab}</p>
          </div>
          <div className="flex gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
              <input 
                type="text" 
                placeholder="Search Records..." 
                className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl pl-12 pr-6 py-3.5 text-[10px] font-bold uppercase tracking-widest outline-none min-w-[300px]"
              />
            </div>
          </div>
        </div>

        {activeTab === 'DASHBOARD' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-in fade-in duration-700">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
               <DollarSign className="text-green-500 mb-4" size={24} />
               <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Revenue</p>
               <p className="text-3xl font-bold">৳ 4.2M</p>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
               <ShoppingBag className="text-blue-500 mb-4" size={24} />
               <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Pieces Sold</p>
               <p className="text-3xl font-bold">{orders.length * 2}</p>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
               <Activity className="text-amber-500 mb-4" size={24} />
               <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Growth</p>
               <p className="text-3xl font-bold">+18.4%</p>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
               <Users className="text-purple-500 mb-4" size={24} />
               <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Clients</p>
               <p className="text-3xl font-bold">1.2K</p>
            </div>
          </div>
        )}

        {activeTab === 'BRANDS' && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 overflow-hidden shadow-sm">
              <div className="p-8 border-b border-zinc-50 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-800/20">
                <h3 className="text-sm font-bold uppercase tracking-widest">Maison Partners</h3>
                <button 
                  onClick={() => setIsAddingBrand(true)}
                  className="px-6 py-3 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2"
                >
                  <Plus size={14} /> Add Brand
                </button>
              </div>
              <table className="w-full text-left">
                <thead className="bg-zinc-50 dark:bg-zinc-800/50">
                  <tr>
                    <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Identity</th>
                    <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Origin</th>
                    <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Description</th>
                    <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800/50">
                  {brands.map(brand => (
                    <tr key={brand.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/10">
                      <td className="px-8 py-6 font-bold serif text-sm">{brand.name}</td>
                      <td className="px-8 py-6">
                        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                          <Globe size={12} className="text-zinc-400" /> {brand.origin}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-xs text-zinc-500 italic max-w-xs truncate">{brand.description}</td>
                      <td className="px-8 py-6">
                        <button onClick={() => handleDeleteBrand(brand.id)} className="p-2.5 text-zinc-400 hover:text-red-500 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'STAFF' && (
          <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
            <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 overflow-hidden">
               <table className="w-full text-left">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/50">
                    <tr>
                      <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Staff Member</th>
                      <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Privilege</th>
                      <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Status</th>
                      <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Member Since</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800/50">
                    {staffList.map(s => (
                      <tr key={s.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/10">
                        <td className="px-8 py-6">
                          <p className="text-sm font-bold">{s.name}</p>
                          <p className="text-[10px] text-zinc-400">{s.email}</p>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-[9px] font-bold uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">{s.role}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                             <span className="text-[10px] font-bold uppercase tracking-widest text-green-600">Active</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-[10px] font-bold uppercase text-zinc-400">{s.joinedDate}</td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
        )}

        {activeTab === 'PRODUCTS' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 overflow-hidden">
              <div className="p-8 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-800/20">
                <button 
                  onClick={() => setIsAddingProduct(true)}
                  className="px-6 py-3 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2"
                >
                  <Plus size={14} /> New Selection
                </button>
              </div>
              <table className="w-full text-left">
                <thead className="bg-zinc-50 dark:bg-zinc-800/50">
                  <tr>
                    <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Identity</th>
                    <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Provenance</th>
                    <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Inventory</th>
                    <th className="px-8 py-5 text-[9px] font-bold uppercase tracking-widest text-zinc-400">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800/50">
                  {products.map(p => (
                    <tr key={p.id}>
                      <td className="px-8 py-6">
                        <p className="text-sm font-bold">{p.name}</p>
                        <p className="text-[9px] text-zinc-400 uppercase tracking-widest">{p.sku}</p>
                      </td>
                      <td className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest">{p.brand}</td>
                      <td className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest">{p.stock} Units</td>
                      <td className="px-8 py-6 font-bold text-sm">৳ {p.price.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Brand Modal */}
      {isAddingBrand && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm" onClick={() => setIsAddingBrand(false)} />
          <div className="relative bg-white dark:bg-zinc-900 w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
            <div className="bg-zinc-900 p-8 text-white text-center">
              <Diamond className="mx-auto mb-4 text-zinc-400" size={32} />
              <h2 className="text-xl font-bold uppercase tracking-widest serif">Register Partner</h2>
            </div>
            <form onSubmit={handleAddBrand} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Maison Name</label>
                <input required value={newBrandForm.name} onChange={e => setNewBrandForm({...newBrandForm, name: e.target.value})} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Country of Origin</label>
                <input required value={newBrandForm.origin} onChange={e => setNewBrandForm({...newBrandForm, origin: e.target.value})} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Philosophical Narrative</label>
                <textarea value={newBrandForm.description} onChange={e => setNewBrandForm({...newBrandForm, description: e.target.value})} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-5 py-4 text-sm focus:ring-1 focus:ring-zinc-900 outline-none h-24 resize-none" />
              </div>
              <div className="flex gap-4">
                <button type="submit" className="flex-1 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white py-4 rounded-xl font-bold uppercase tracking-widest text-[10px]">Confirm</button>
                <button type="button" onClick={() => setIsAddingBrand(false)} className="px-8 border border-zinc-100 rounded-xl font-bold uppercase tracking-widest text-[10px]">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {isAddingProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm" onClick={() => setIsAddingProduct(false)} />
          <div className="relative bg-white dark:bg-zinc-900 w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
             <div className="bg-zinc-900 p-8 text-white flex justify-between items-center">
                <h2 className="text-xl font-bold uppercase tracking-widest serif">Curate Selection</h2>
                <button onClick={() => setIsAddingProduct(false)}><X size={20} /></button>
             </div>
             <form onSubmit={handleAddProductSubmit} className="p-8 grid grid-cols-2 gap-6 max-h-[70vh] overflow-y-auto scroll-hide">
                <div className="col-span-2 space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Identity Name</label>
                   <input required className="w-full bg-zinc-50 dark:bg-zinc-800 rounded-xl px-5 py-4 text-sm outline-none" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Select Heritage Brand</label>
                   <select className="w-full bg-zinc-50 dark:bg-zinc-800 rounded-xl px-5 py-4 text-sm outline-none">
                      {brands.map(b => <option key={b.id}>{b.name}</option>)}
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Retail Value</label>
                   <input type="number" className="w-full bg-zinc-50 dark:bg-zinc-800 rounded-xl px-5 py-4 text-sm outline-none" placeholder="৳" />
                </div>
                <button className="col-span-2 bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white py-6 rounded-2xl font-bold uppercase tracking-widest text-[11px]">Publish Selection</button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
