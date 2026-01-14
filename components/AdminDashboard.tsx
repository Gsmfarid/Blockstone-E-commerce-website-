
import React, { useState } from 'react';
import { Product, Order, OrderStatus, User } from '../types';
import { LayoutDashboard, ShoppingBag, ListOrdered, Users, Settings, Plus, DollarSign, RefreshCw, Clock, CheckCircle, Search, Edit3, Trash2 } from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (p: Product) => void;
  onUpdateProduct: (p: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: OrderStatus) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  products, 
  orders, 
  onAddProduct, 
  onUpdateProduct, 
  onDeleteProduct, 
  onUpdateOrderStatus 
}) => {
  const [activeTab, setActiveTab] = useState<'STATS' | 'PRODUCTS' | 'ORDERS' | 'USERS'>('STATS');
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProductForm, setNewProductForm] = useState({
    name: '', brand: '', sku: '', price: '', category: 'Men', image: '', description: ''
  });

  const totalRevenue = orders.reduce((acc, o) => o.status === 'DELIVERED' ? acc + o.total : acc, 0);
  const pendingOrders = orders.filter(o => o.status === 'PENDING').length;
  const returnedOrders = orders.filter(o => o.status === 'RETURNED').length;

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProduct({
      id: 'p' + Date.now(),
      sku: newProductForm.sku || ('BSF-' + Date.now()),
      name: newProductForm.name,
      brand: newProductForm.brand || 'Black Stone',
      price: Number(newProductForm.price),
      category: newProductForm.category as 'Men' | 'Women',
      image: newProductForm.image,
      images: [newProductForm.image],
      description: newProductForm.description,
      specs: [],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Neutral'],
      rating: 5.0,
      stock: 10
    });
    setNewProductForm({ name: '', brand: '', sku: '', price: '', category: 'Men', image: '', description: '' });
    setIsAddingProduct(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-zinc-900 text-white flex flex-col fixed h-full z-40">
        <div className="p-8 border-b border-zinc-800">
          <h2 className="text-xl font-bold uppercase tracking-tighter">Black Stone <span className="font-light">CMS</span></h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'STATS', icon: LayoutDashboard, label: 'Analytics' },
            { id: 'PRODUCTS', icon: ShoppingBag, label: 'Products' },
            { id: 'ORDERS', icon: ListOrdered, label: 'Orders' },
            { id: 'USERS', icon: Users, label: 'Team' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm uppercase tracking-widest font-bold ${
                activeTab === item.id ? 'bg-white text-zinc-900 shadow-xl' : 'text-zinc-500 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </nav>
        <div className="p-8 border-t border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold">A</div>
            <div>
              <p className="text-xs font-bold uppercase">Administrator</p>
              <p className="text-[10px] text-zinc-500">Master Console</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 p-12">
        {activeTab === 'STATS' && (
          <div className="animate-in fade-in duration-500">
            <h1 className="text-3xl font-bold mb-8 uppercase tracking-tight">Business Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
                <div className="bg-green-50 text-green-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><DollarSign /></div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Total Sales</p>
                <p className="text-3xl font-bold">৳ {totalRevenue.toLocaleString()}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
                <div className="bg-amber-50 text-amber-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><Clock /></div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Pending Orders</p>
                <p className="text-3xl font-bold">{pendingOrders}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
                <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><ShoppingBag /></div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Pieces Listed</p>
                <p className="text-3xl font-bold">{products.length}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
                <div className="bg-red-50 text-red-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><RefreshCw /></div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Returns</p>
                <p className="text-3xl font-bold">{returnedOrders}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Recent Sales Trend</h3>
                <div className="h-48 flex items-end gap-2">
                  {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                    <div key={i} className="flex-1 bg-zinc-900 rounded-t-lg transition-all hover:bg-zinc-600" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Inventory Health</h3>
                <div className="space-y-4">
                  {products.slice(0, 4).map(p => (
                    <div key={p.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="text-xs font-bold">{p.name}</p>
                          <p className="text-[10px] text-zinc-400">Stock Status</p>
                        </div>
                      </div>
                      <span className={`text-xs font-bold ${p.stock < 5 ? 'text-red-500' : 'text-zinc-400'}`}>{p.stock} Left</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'PRODUCTS' && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold uppercase tracking-tight">Product Management</h1>
              <button 
                onClick={() => setIsAddingProduct(true)}
                className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-zinc-700 shadow-xl"
              >
                <Plus size={16} /> Add New Piece
              </button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-zinc-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-zinc-50 border-b border-zinc-100">
                  <tr>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Product</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Brand</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Category</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Price</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-4">
                          <img src={p.image} className="w-12 h-16 rounded-lg object-cover" />
                          <div>
                            <span className="text-sm font-bold block">{p.name}</span>
                            <span className="text-[10px] text-zinc-400 font-mono">{p.sku}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-zinc-900">{p.brand}</td>
                      <td className="px-8 py-4 text-xs font-medium uppercase tracking-widest text-zinc-500">{p.category}</td>
                      <td className="px-8 py-4 text-sm font-bold">৳ {p.price.toLocaleString()}</td>
                      <td className="px-8 py-4">
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-zinc-200"><Edit3 size={16} /></button>
                          <button onClick={() => onDeleteProduct(p.id)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors border border-transparent hover:border-red-100"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'ORDERS' && (
          <div className="animate-in slide-in-from-right-4 duration-500">
            <h1 className="text-3xl font-bold mb-8 uppercase tracking-tight">Order Processing</h1>
            <div className="bg-white rounded-3xl shadow-sm border border-zinc-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-zinc-50 border-b border-zinc-100">
                  <tr>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Order ID</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Customer</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Total</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Status</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="px-8 py-4 font-mono text-xs">#{o.id}</td>
                      <td className="px-8 py-4">
                        <p className="text-sm font-bold">{o.customer.name}</p>
                        <p className="text-[10px] text-zinc-400">{o.customer.email}</p>
                      </td>
                      <td className="px-8 py-4 text-sm font-bold">৳ {o.total.toLocaleString()}</td>
                      <td className="px-8 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                          o.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                          o.status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                          o.status === 'RETURNED' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="px-8 py-4">
                        <select 
                          value={o.status}
                          onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as OrderStatus)}
                          className="bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 text-[10px] font-bold uppercase outline-none"
                        >
                          <option value="PENDING">Pending</option>
                          <option value="SHIPPED">Shipped</option>
                          <option value="DELIVERED">Delivered</option>
                          <option value="RETURNED">Returned</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add Product Modal Overlay */}
      {isAddingProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm" onClick={() => setIsAddingProduct(false)} />
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-zinc-900 p-8 text-white">
              <h2 className="text-xl font-bold uppercase tracking-widest">Add New Luxury Piece</h2>
            </div>
            <form onSubmit={handleProductSubmit} className="p-8 grid grid-cols-2 gap-6">
              <div className="space-y-2 col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Product Name</label>
                <input required value={newProductForm.name} onChange={e => setNewProductForm({...newProductForm, name: e.target.value})} className="w-full bg-zinc-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="Enter name..." />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Brand</label>
                <input required value={newProductForm.brand} onChange={e => setNewProductForm({...newProductForm, brand: e.target.value})} className="w-full bg-zinc-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="Noir Atelier" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">SKU Code</label>
                <input required value={newProductForm.sku} onChange={e => setNewProductForm({...newProductForm, sku: e.target.value})} className="w-full bg-zinc-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="BSF-M1-XXX" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Price (BDT)</label>
                <input type="number" required value={newProductForm.price} onChange={e => setNewProductForm({...newProductForm, price: e.target.value})} className="w-full bg-zinc-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="15000" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Category</label>
                <select value={newProductForm.category} onChange={e => setNewProductForm({...newProductForm, category: e.target.value})} className="w-full bg-zinc-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none">
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                </select>
              </div>
              <div className="space-y-2 col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Image URL</label>
                <input required value={newProductForm.image} onChange={e => setNewProductForm({...newProductForm, image: e.target.value})} className="w-full bg-zinc-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none" placeholder="https://images.unsplash.com/..." />
              </div>
              <div className="space-y-2 col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Description</label>
                <textarea rows={3} value={newProductForm.description} onChange={e => setNewProductForm({...newProductForm, description: e.target.value})} className="w-full bg-zinc-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-zinc-900 outline-none resize-none" placeholder="Tell the story of this piece..." />
              </div>
              <button type="submit" className="col-span-2 bg-zinc-900 text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-zinc-800">Save Piece to Collection</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
