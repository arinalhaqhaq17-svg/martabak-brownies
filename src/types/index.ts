export type UserRole = 'admin' | 'staff' | 'customer';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone_number?: string;
  role: UserRole;
  created_at?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  display_order: number;
  is_active: boolean;
  created_at?: string;
}

export interface Topping {
  id: string;
  name: string;
  price: number;
  is_available: boolean;
}

export interface Product {
  id: string;
  category_id?: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  image_url?: string;
  stock: number;
  is_available: boolean;
  is_featured: boolean;
  display_order: number;
  category?: Category;
  toppings?: Topping[];
  created_at?: string;
}

export interface CartItem {
  cartItemId: string; // unique string for same product with different toppings
  productId: string;
  name: string;
  price: number;
  imageUrl?: string;
  quantity: number;
  selectedToppings: Topping[];
  notes?: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'ready' | 'completed' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';
export type DeliveryType = 'delivery' | 'pickup';

export interface OrderItemSnapshot {
  id: string;
  product_name: string;
  product_price: number;
  quantity: number;
  toppings: Array<{ id: string; name: string; price: number }>;
  item_total: number;
  notes?: string;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id?: string;
  customer_name: string;
  customer_whatsapp: string;
  delivery_address?: string;
  delivery_type: DeliveryType;
  scheduled_at?: string;
  payment_method: string;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  promo_id?: string;
  promo_code?: string;
  subtotal: number;
  delivery_fee: number;
  discount_amount: number;
  total_amount: number;
  order_notes?: string;
  internal_notes?: string;
  created_at: string;
  items?: OrderItemSnapshot[];
}

export interface Customer {
  id: string;
  name: string;
  whatsapp_number: string;
  default_address?: string;
  total_orders: number;
  total_spent: number;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface Promo {
  id: string;
  code: string;
  description?: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  min_order_amount: number;
  max_discount_amount?: number;
  usage_limit?: number;
  times_used: number;
  start_date?: string;
  end_date?: string;
  is_active: boolean;
}

export interface StoreSettings {
  id?: string;
  store_name: string;
  tagline: string;
  logo_url?: string;
  whatsapp_number: string;
  store_address: string;
  opening_hours: string;
  delivery_fee: number;
  min_order_amount: number;
  is_store_open: boolean;
  payment_methods: string[];
}
