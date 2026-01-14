
import { supabase } from '../lib/supabase';
import { Product, Order, User } from '../types';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../constants';

/**
 * সুপাবেস সেটআপ করার জন্য নিচের SQL কোডটি আপনার Supabase SQL Editor-এ রান করুন:
 * 
 * -- ১. প্রোডাক্ট টেবিল তৈরি
 * create table products (
 *   id text primary key,
 *   sku text,
 *   name text not null,
 *   brand text,
 *   price numeric not null,
 *   originalPrice numeric,
 *   category text,
 *   image text,
 *   secondaryImage text,
 *   images text[],
 *   description text,
 *   specs jsonb,
 *   isNew boolean default false,
 *   sizes text[],
 *   colors text[],
 *   rating numeric,
 *   stock integer,
 *   created_at timestamp with time zone default now()
 * );
 * 
 * -- ২. অর্ডার টেবিল তৈরি
 * create table orders (
 *   id text primary key,
 *   items jsonb,
 *   subtotal numeric,
 *   shipping numeric,
 *   total numeric,
 *   customer_details jsonb,
 *   payment_method text,
 *   status text,
 *   order_date timestamp with time zone default now()
 * );
 * 
 * -- ৩. প্রোফাইল টেবিল তৈরি
 * create table profiles (
 *   id text primary key,
 *   full_name text,
 *   email text unique,
 *   phone text,
 *   loyalty_points integer default 0,
 *   addresses jsonb,
 *   role text,
 *   updated_at timestamp with time zone default now()
 * );
 */

export const dbService = {
  // সুপাবেস ঠিকভাবে কনফিগার করা আছে কি না তা চেক করার জন্য
  isConfigured(): boolean {
    const clientUrl = (supabase as any).supabaseUrl;
    return clientUrl && !clientUrl.includes('your-project-url');
  },

  // PRODUCTS: সুপাবেস থেকে প্রোডাক্ট আনা
  async getAllProducts(): Promise<Product[]> {
    if (!this.isConfigured()) {
      console.warn("Black Stone Fashion: Supabase is not configured. Using local boutique archive.");
      return FALLBACK_PRODUCTS;
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Supabase Error (getAllProducts):", error.message || "Unknown error occurred");
        return FALLBACK_PRODUCTS;
      }
      
      // টেবিল খালি থাকলে লোকাল ডাটা রিটার্ন করবে
      if (!data || data.length === 0) {
        console.info("Supabase table is empty. Loading local collection.");
        return FALLBACK_PRODUCTS;
      }
      
      // Ensure arrays are handled correctly if they come back as null
      const formattedData = data.map(p => ({
        ...p,
        images: p.images || [p.image],
        sizes: p.sizes || [],
        colors: p.colors || [],
        specs: p.specs || []
      }));
      
      return formattedData as Product[];
    } catch (err: any) {
      console.error("Critical error fetching products from Supabase:", err?.message || "Internal Service Error");
      return FALLBACK_PRODUCTS;
    }
  },

  async getProductById(id: string): Promise<Product | null> {
    if (!this.isConfigured()) return FALLBACK_PRODUCTS.find(p => p.id === id) || null;

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error("Supabase Error (getProductById):", error.message || "Could not find product");
        return null;
      }
      return data as Product;
    } catch (err: any) {
      console.error("Error in getProductById:", err?.message || "Internal Service Error");
      return null;
    }
  },

  // ORDERS: নতুন অর্ডার সেভ করা
  async saveOrder(order: Order): Promise<boolean> {
    if (!this.isConfigured()) {
      console.warn("Supabase not configured. Order saved to local session only.");
      return true; 
    }

    try {
      const { error } = await supabase
        .from('orders')
        .insert([{
          id: order.id,
          items: order.items,
          subtotal: order.subtotal,
          shipping: order.shipping,
          total: order.total,
          customer_details: order.customer,
          payment_method: order.paymentMethod,
          status: order.status,
          order_date: new Date().toISOString()
        }]);

      if (error) {
        console.error("Supabase Order Insertion Error:", error.message || "Failed to insert order");
        return false;
      }
      return true;
    } catch (err: any) {
      console.error("Error saving order to Supabase:", err?.message || "Internal Service Error");
      return false;
    }
  },

  // USERS: ইউজার প্রোফাইল সিঙ্ক করা
  async syncUser(user: User): Promise<void> {
    if (!this.isConfigured()) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          full_name: user.name,
          email: user.email,
          phone: user.phone,
          loyalty_points: user.loyaltyPoints,
          addresses: user.addresses,
          role: user.role,
          updated_at: new Date().toISOString()
        }, { onConflict: 'email' });

      if (error) {
        console.error("Supabase Profile Sync Error:", error.message || "Failed to sync profile");
      }
    } catch (err: any) {
      console.error("Error syncing user profile:", err?.message || "Internal Service Error");
    }
  }
};
