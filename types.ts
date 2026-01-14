
export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  isVerified?: boolean;
  images?: string[];
}

export interface Specification {
  label: string;
  value: string;
}

export interface Brand {
  id: string;
  name: string;
  logo?: string;
  description?: string;
  origin?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: 'Men' | 'Women' | 'Accessories';
  subCategory?: string;
  image: string;
  secondaryImage?: string;
  images: string[];
  videoUrl?: string;
  description: string;
  specs: Specification[];
  isNew?: boolean;
  reviews?: Review[];
  sizes: string[];
  colors: string[];
  rating: number;
  stock: number;
  discount?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  subCategories: string[];
  showOnHome: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'PERCENT' | 'FIXED';
  value: number;
  expiry: string;
  isActive: boolean;
  usageCount: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface DeliveryOption {
  id: string;
  name: string;
  price: number;
  description: string;
}

export type PaymentMethod = 'CARD' | 'BKASH' | 'NAGAD' | 'COD';
export type UserRole = 'ADMIN' | 'MANAGER' | 'STAFF' | 'EDITOR' | 'USER';
export type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
export type Currency = 'BDT' | 'USD';
export type Language = 'EN' | 'BN';

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  loyaltyPoints: number;
  addresses: Address[];
  status: 'ACTIVE' | 'BLOCKED';
  joinedDate: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  date: string;
  paymentStatus: 'PAID' | 'UNPAID' | 'REFUNDED';
}

export interface OrderDetails {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  paymentMethod: PaymentMethod;
  deliveryOption: string;
}

export interface SiteConfig {
  siteName: string;
  logoUrl: string;
  contactEmail: string;
  contactPhone: string;
  aboutText: string;
  privacyPolicy: string;
  defaultCurrency: Currency;
  seoTitle: string;
}
