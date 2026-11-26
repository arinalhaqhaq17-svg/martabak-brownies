import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Product, Category, Topping, StoreSettings, Order, Promo, Customer } from '@/types';

// Default initial state for offline/demo/first-load
export const DEFAULT_SETTINGS: StoreSettings = {
  store_name: 'Martabak Brownis Banda Aceh',
  tagline: 'Lembut di Dalam, Manis di Setiap Gigitan',
  logo_url: '/images/logo-martabak-brownies.jpg',
  whatsapp_number: '6281269001234',
  store_address: 'Jl. Teuku Umar No. 88, Setui, Banda Aceh, Aceh',
  opening_hours: '14:00 - 22:30 WIB',
  delivery_fee: 10000,
  min_order_amount: 25000,
  is_store_open: true,
  payment_methods: [
    'Transfer Bank BCA',
    'Transfer Bank BSI (Aceh)',
    'QRIS All Payment',
    'Bayar di Tempat (COD)'
  ]
};

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Signature Martabak Brownies', slug: 'signature', description: 'Adonan fudgy brownies legit lembut khas Banda Aceh', display_order: 1, is_active: true },
  { id: 'cat-2', name: 'Double Topping Favorit', slug: 'double-topping', description: 'Perpaduan 2 topping istimewa yang lumer di mulut', display_order: 2, is_active: true },
  { id: 'cat-3', name: 'Special Pizza Brownies', slug: 'pizza-brownies', description: '1 loyang 8 rasa premium untuk momen kumpul bersama', display_order: 3, is_active: true },
  { id: 'cat-4', name: 'Minuman Segar', slug: 'minuman', description: 'Penyegar dahaga pendamping martabak brownies', display_order: 4, is_active: true }
];

export const DEFAULT_TOPPINGS: Topping[] = [
  { id: 'top-1', name: 'Keju Cheddar Melimpah', price: 6000, is_available: true },
  { id: 'top-2', name: 'Cokelat Meises Belgia', price: 5000, is_available: true },
  { id: 'top-3', name: 'Kacang Sangrai Karamel', price: 5000, is_available: true },
  { id: 'top-4', name: 'Nutella Lumer Asli', price: 10000, is_available: true },
  { id: 'top-5', name: 'Ovomaltine Crunchy', price: 10000, is_available: true },
  { id: 'top-6', name: 'Matcha Green Tea Glaze', price: 8000, is_available: true },
  { id: 'top-7', name: 'Chunky Oreo Crumb', price: 6000, is_available: true },
  { id: 'top-8', name: 'Almond Slice Roasted', price: 8000, is_available: true }
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    category_id: 'cat-1',
    name: 'Classic Fudgy Martabak Brownies',
    slug: 'classic-fudgy-martabak-brownies',
    description: 'Adonan martabak brownies original dengan kepekatan cokelat dark Valrhona yang legit, renyah di tepi dan lumer di dalam.',
    price: 45000,
    image_url: '/images/martabak-brownies-asli.jpg', // Martabak Brownies Asli bersarang hitam pekat dengan isian cream cheese / susu lumer
    stock: 50,
    is_available: true,
    is_featured: true,
    display_order: 1,
  },
  {
    id: 'prod-2',
    category_id: 'cat-1',
    name: 'Martabak Brownies Nutella Almond',
    slug: 'martabak-brownies-nutella-almond',
    description: 'Olesan selai Nutella lumer tebal dipadu taburan potongan kacang almond sangrai yang renyah dan gurih.',
    price: 58000,
    image_url: '/images/martabak-brownies-asli.jpg', // Martabak Brownies Asli
    stock: 35,
    is_available: true,
    is_featured: true,
    display_order: 2,
  },
  {
    id: 'prod-3',
    category_id: 'cat-2',
    name: 'Double Cheese & Chocolate Blast',
    slug: 'double-cheese-chocolate-blast',
    description: 'Kombinasi klasik legendaris: parutan keju cheddar gunungan dan meises cokelat premium susu kental manis.',
    price: 52000,
    image_url: '/images/martabak-brownies-asli.jpg', // Martabak Brownies Asli dengan cream keju
    stock: 40,
    is_available: true,
    is_featured: true,
    display_order: 3,
  },
  {
    id: 'prod-4',
    category_id: 'cat-2',
    name: 'Matcha Cream & Oreo Crunch',
    slug: 'matcha-cream-oreo-crunch',
    description: 'Glaze green tea aroma otentik dengan taburan crumb Oreo renyah di atas tekstur brownies hangat.',
    price: 55000,
    image_url: '/images/martabak-brownies-asli.jpg', // Martabak Brownies Asli
    stock: 25,
    is_available: true,
    is_featured: false,
    display_order: 4,
  },
  {
    id: 'prod-5',
    category_id: 'cat-3',
    name: 'Pizza Brownies 8 Rasa Sultan',
    slug: 'pizza-brownies-8-rasa-sultan',
    description: '1 Loyang besar isi 8 slice dengan 8 rasa berbeda: Nutella, Keju, Almond, Oreo, Kacang, Matcha, Red Velvet & Meises.',
    price: 75000,
    image_url: '/images/martabak-brownies-asli.jpg', // Martabak Brownies Asli
    stock: 20,
    is_available: true,
    is_featured: true,
    display_order: 5,
  },
  {
    id: 'prod-6',
    category_id: 'cat-4',
    name: 'Kopi Susu Gayo Brownies Chill',
    slug: 'kopi-susu-gayo-brownies-chill',
    description: 'Racikan kopi Arabika Gayo asli Aceh dengan susu segar creamy dan sentuhan sirup gula aren lokal.',
    price: 18000,
    image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80', // Kopi Susu Aren Gayo dingin segar
    stock: 60,
    is_available: true,
    is_featured: false,
    display_order: 6,
  }
];

export const DEFAULT_PROMOS: Promo[] = [
  {
    id: 'promo-1',
    code: 'MANISLEZAT',
    description: 'Diskon Spesial 15% untuk pencinta Martabak Brownies',
    discount_type: 'percentage',
    discount_value: 15,
    min_order_amount: 50000,
    max_discount_amount: 20000,
    times_used: 12,
    is_active: true
  },
  {
    id: 'promo-2',
    code: 'ACEHHEMAT',
    description: 'Potongan langsung Rp 10.000',
    discount_type: 'fixed',
    discount_value: 10000,
    min_order_amount: 70000,
    times_used: 8,
    is_active: true
  }
];

// Helper local storage data manager for seamless offline & testing mode
const getLocalData = <T,>(key: string, defaultData: T): T => {
  try {
    const val = localStorage.getItem(`mb_${key}`);
    return val ? JSON.parse(val) : defaultData;
  } catch {
    return defaultData;
  }
};

const setLocalData = <T,>(key: string, data: T): void => {
  try {
    localStorage.setItem(`mb_${key}`, JSON.stringify(data));
  } catch (e) {
    console.error(e);
  }
};

// ==========================================
// STORE SETTINGS SERVICE
// ==========================================
export const getStoreSettings = async (): Promise<StoreSettings> => {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('store_settings').select('*').limit(1).single();
      if (!error && data) return data;
    } catch (e) {
      console.warn('Fallback to local store settings', e);
    }
  }
  return getLocalData('settings', DEFAULT_SETTINGS);
};

export const updateStoreSettings = async (settings: StoreSettings): Promise<StoreSettings> => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('store_settings').upsert([settings]).select().single();
    if (error) throw error;
    return data;
  }
  setLocalData('settings', settings);
  return settings;
};

// ==========================================
// CATEGORIES SERVICE
// ==========================================
export const getCategories = async (): Promise<Category[]> => {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('categories').select('*').order('display_order');
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn('Fallback to local categories', e);
    }
  }
  return getLocalData('categories', DEFAULT_CATEGORIES);
};

export const saveCategory = async (cat: Partial<Category>): Promise<Category> => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('categories').upsert([cat]).select().single();
    if (error) throw error;
    return data;
  }
  const current = getLocalData('categories', DEFAULT_CATEGORIES);
  let updated: Category[];
  if (cat.id) {
    updated = current.map(c => c.id === cat.id ? { ...c, ...cat } as Category : c);
  } else {
    const newCat = { ...cat, id: `cat-${Date.now()}`, display_order: current.length + 1, is_active: true } as Category;
    updated = [...current, newCat];
  }
  setLocalData('categories', updated);
  return cat as Category;
};

export const deleteCategory = async (id: string): Promise<void> => {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) throw error;
    return;
  }
  const current = getLocalData('categories', DEFAULT_CATEGORIES);
  setLocalData('categories', current.filter(c => c.id !== id));
};

// ==========================================
// TOPPINGS SERVICE
// ==========================================
export const getToppings = async (): Promise<Topping[]> => {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('toppings').select('*').order('price');
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn('Fallback to local toppings', e);
    }
  }
  return getLocalData('toppings', DEFAULT_TOPPINGS);
};

export const saveTopping = async (top: Partial<Topping>): Promise<Topping> => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('toppings').upsert([top]).select().single();
    if (error) throw error;
    return data;
  }
  const current = getLocalData('toppings', DEFAULT_TOPPINGS);
  let updated: Topping[];
  if (top.id) {
    updated = current.map(t => t.id === top.id ? { ...t, ...top } as Topping : t);
  } else {
    const newTop = { ...top, id: `top-${Date.now()}`, is_available: true } as Topping;
    updated = [...current, newTop];
  }
  setLocalData('toppings', updated);
  return top as Topping;
};

export const deleteTopping = async (id: string): Promise<void> => {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('toppings').delete().eq('id', id);
    if (error) throw error;
    return;
  }
  const current = getLocalData('toppings', DEFAULT_TOPPINGS);
  setLocalData('toppings', current.filter(t => t.id !== id));
};

// ==========================================
// PRODUCTS SERVICE
// ==========================================
export const getProducts = async (): Promise<Product[]> => {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`*, category:categories(*)`)
        .order('display_order');
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn('Fallback to local products', e);
    }
  }
  return getLocalData('products', DEFAULT_PRODUCTS);
};

export const getProductBySlug = async (slug: string): Promise<Product | null> => {
  const products = await getProducts();
  return products.find(p => p.slug === slug || p.id === slug) || null;
};

export const saveProduct = async (prod: Partial<Product>): Promise<Product> => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('products').upsert([prod]).select().single();
    if (error) throw error;
    return data;
  }
  const current = getLocalData('products', DEFAULT_PRODUCTS);
  let updated: Product[];
  if (prod.id) {
    updated = current.map(p => p.id === prod.id ? { ...p, ...prod } as Product : p);
  } else {
    const newProd = {
      ...prod,
      id: `prod-${Date.now()}`,
      slug: prod.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || `prod-${Date.now()}`,
      stock: prod.stock ?? 50,
      is_available: true,
      display_order: current.length + 1
    } as Product;
    updated = [...current, newProd];
  }
  setLocalData('products', updated);
  return prod as Product;
};

export const deleteProduct = async (id: string): Promise<void> => {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
    return;
  }
  const current = getLocalData('products', DEFAULT_PRODUCTS);
  setLocalData('products', current.filter(p => p.id !== id));
};

// ==========================================
// PROMOTIONS SERVICE
// ==========================================
export const getPromos = async (): Promise<Promo[]> => {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('promos').select('*');
      if (!error && data && data.length > 0) return data;
    } catch (e) {
      console.warn('Fallback to local promos', e);
    }
  }
  return getLocalData('promos', DEFAULT_PROMOS);
};

export const savePromo = async (promo: Partial<Promo>): Promise<Promo> => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('promos').upsert([promo]).select().single();
    if (error) throw error;
    return data;
  }
  const current = getLocalData('promos', DEFAULT_PROMOS);
  let updated: Promo[];
  if (promo.id) {
    updated = current.map(p => p.id === promo.id ? { ...p, ...promo } as Promo : p);
  } else {
    const newPromo = { ...promo, id: `promo-${Date.now()}`, times_used: 0, is_active: true } as Promo;
    updated = [...current, newPromo];
  }
  setLocalData('promos', updated);
  return promo as Promo;
};

export const deletePromo = async (id: string): Promise<void> => {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('promos').delete().eq('id', id);
    if (error) throw error;
    return;
  }
  const current = getLocalData('promos', DEFAULT_PROMOS);
  setLocalData('promos', current.filter(p => p.id !== id));
};

// ==========================================
// CHECKOUT & ORDERS SERVICE
// ==========================================
export interface CheckoutPayload {
  customerName: string;
  whatsappNumber: string;
  deliveryAddress: string;
  deliveryType: 'delivery' | 'pickup';
  scheduledAt?: string;
  paymentMethod: string;
  orderNotes?: string;
  promoCode?: string;
  cartItems: Array<{
    productId: string;
    quantity: number;
    toppingIds: string[];
    notes?: string;
  }>;
}

export const submitCheckout = async (payload: CheckoutPayload): Promise<{
  success: boolean;
  orderNumber: string;
  total: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  orderId?: string;
}> => {
  // Try remote Supabase RPC first
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.rpc('create_secure_checkout', {
      p_customer_name: payload.customerName,
      p_whatsapp: payload.whatsappNumber,
      p_delivery_address: payload.deliveryAddress,
      p_delivery_type: payload.deliveryType,
      p_scheduled_at: payload.scheduledAt || '',
      p_payment_method: payload.paymentMethod,
      p_order_notes: payload.orderNotes || '',
      p_promo_code: payload.promoCode || null,
      p_cart_items: payload.cartItems,
    });

    if (error) {
      throw new Error(error.message);
    }
    return {
      success: true,
      orderNumber: data.order_number,
      total: data.total,
      subtotal: data.subtotal,
      deliveryFee: data.delivery_fee,
      discount: data.discount,
      orderId: data.order_id,
    };
  }

  // Pure Atomic Offline/Local Validation simulation
  const products = await getProducts();
  const toppings = await getToppings();
  const settings = await getStoreSettings();
  const promos = await getPromos();

  if (!settings.is_store_open) {
    throw new Error('Mohon maaf, toko saat ini sedang tutup untuk pesanan baru.');
  }

  let subtotal = 0;
  const orderItemsSnapshots: any[] = [];

  for (const item of payload.cartItems) {
    const product = products.find(p => p.id === item.productId);
    if (!product || !product.is_available) {
      throw new Error(`Produk tidak tersedia.`);
    }
    if (product.stock < item.quantity) {
      throw new Error(`Stok ${product.name} tidak mencukupi (sisa ${product.stock}).`);
    }

    const itemToppings = toppings.filter(t => item.toppingIds.includes(t.id));
    const toppingsTotal = itemToppings.reduce((sum, t) => sum + t.price, 0);
    const itemTotal = (product.price + toppingsTotal) * item.quantity;
    subtotal += itemTotal;

    orderItemsSnapshots.push({
      id: `oi-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      product_name: product.name,
      product_price: product.price,
      quantity: item.quantity,
      toppings: itemToppings.map(t => ({ id: t.id, name: t.name, price: t.price })),
      item_total: itemTotal,
      notes: item.notes,
    });

    // atomic stock update
    product.stock -= item.quantity;
  }

  setLocalData('products', products);

  if (subtotal < settings.min_order_amount) {
    throw new Error(`Pesanan belum memenuhi minimum belanja (Rp ${settings.min_order_amount.toLocaleString('id-ID')}).`);
  }

  const deliveryFee = payload.deliveryType === 'delivery' ? settings.delivery_fee : 0;
  let discount = 0;

  if (payload.promoCode) {
    const promo = promos.find(p => p.code.toUpperCase() === payload.promoCode?.trim().toUpperCase() && p.is_active);
    if (promo && subtotal >= promo.min_order_amount) {
      if (promo.discount_type === 'percentage') {
        discount = Math.floor((subtotal * promo.discount_value) / 100);
        if (promo.max_discount_amount && discount > promo.max_discount_amount) {
          discount = promo.max_discount_amount;
        }
      } else {
        discount = promo.discount_value;
      }
      promo.times_used += 1;
      setLocalData('promos', promos);
    }
  }

  const total = Math.max(0, subtotal + deliveryFee - discount);
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const orderNumber = `MB-${dateStr}-${Math.floor(1000 + Math.random() * 9000)}`;

  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    order_number: orderNumber,
    customer_name: payload.customerName,
    customer_whatsapp: payload.whatsappNumber,
    delivery_address: payload.deliveryAddress,
    delivery_type: payload.deliveryType,
    scheduled_at: payload.scheduledAt,
    payment_method: payload.paymentMethod,
    payment_status: 'unpaid',
    order_status: 'pending',
    promo_code: payload.promoCode,
    subtotal,
    delivery_fee: deliveryFee,
    discount_amount: discount,
    total_amount: total,
    order_notes: payload.orderNotes,
    created_at: now.toISOString(),
    items: orderItemsSnapshots,
  };

  const currentOrders = getLocalData<Order[]>('orders', []);
  setLocalData('orders', [newOrder, ...currentOrders]);

  // Update customer ledger
  const currentCustomers = getLocalData<Customer[]>('customers', []);
  const custIndex = currentCustomers.findIndex(c => c.whatsapp_number === payload.whatsappNumber);
  if (custIndex >= 0) {
    currentCustomers[custIndex].total_orders += 1;
    currentCustomers[custIndex].total_spent += total;
    currentCustomers[custIndex].name = payload.customerName;
    currentCustomers[custIndex].default_address = payload.deliveryAddress || currentCustomers[custIndex].default_address;
  } else {
    currentCustomers.push({
      id: `cust-${Date.now()}`,
      name: payload.customerName,
      whatsapp_number: payload.whatsappNumber,
      default_address: payload.deliveryAddress,
      total_orders: 1,
      total_spent: total,
      is_archived: false,
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    });
  }
  setLocalData('customers', currentCustomers);

  return {
    success: true,
    orderNumber,
    total,
    subtotal,
    deliveryFee,
    discount,
    orderId: newOrder.id,
  };
};

export const trackOrder = async (orderNumber: string, whatsapp: string): Promise<Order | null> => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.rpc('track_order', {
      p_order_number: orderNumber.trim(),
      p_whatsapp: whatsapp.trim(),
    });
    if (error || !data || !data.found) return null;
    return data as Order;
  }

  const orders = getLocalData<Order[]>('orders', []);
  const found = orders.find(
    o => o.order_number.toUpperCase() === orderNumber.trim().toUpperCase() &&
         o.customer_whatsapp.replace(/\D/g, '') === whatsapp.replace(/\D/g, '')
  );
  return found || null;
};

// ==========================================
// ADMIN ORDERS, CUSTOMERS & REPORT SERVICES
// ==========================================
export const getAdminOrders = async (): Promise<Order[]> => {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`*, items:order_items(*)`)
        .order('created_at', { ascending: false });
      if (!error && data) return data;
    } catch (e) {
      console.warn('Fallback to local orders', e);
    }
  }
  return getLocalData<Order[]>('orders', []);
};

export const updateOrderStatus = async (
  orderId: string, 
  orderStatus: Order['order_status'], 
  paymentStatus?: Order['payment_status'], 
  internalNotes?: string
): Promise<void> => {
  if (isSupabaseConfigured) {
    const payload: any = { order_status: orderStatus };
    if (paymentStatus) payload.payment_status = paymentStatus;
    if (internalNotes !== undefined) payload.internal_notes = internalNotes;
    const { error } = await supabase.from('orders').update(payload).eq('id', orderId);
    if (error) throw error;
    return;
  }

  const orders = getLocalData<Order[]>('orders', []);
  const updated = orders.map(o => {
    if (o.id === orderId) {
      return {
        ...o,
        order_status: orderStatus,
        payment_status: paymentStatus || o.payment_status,
        internal_notes: internalNotes !== undefined ? internalNotes : o.internal_notes,
      };
    }
    return o;
  });
  setLocalData('orders', updated);
};

export const getCustomers = async (): Promise<Customer[]> => {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('customers').select('*').order('total_spent', { ascending: false });
      if (!error && data) return data;
    } catch (e) {
      console.warn('Fallback to local customers', e);
    }
  }
  return getLocalData<Customer[]>('customers', []);
};

export const saveCustomer = async (cust: Partial<Customer>): Promise<Customer> => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('customers').upsert([cust]).select().single();
    if (error) throw error;
    return data;
  }
  const current = getLocalData<Customer[]>('customers', []);
  const updated = current.map(c => c.id === cust.id ? { ...c, ...cust } as Customer : c);
  setLocalData('customers', updated);
  return cust as Customer;
};
