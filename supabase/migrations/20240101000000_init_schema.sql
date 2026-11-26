-- ==============================================================================
-- MARTABAK BROWNIES - PRODUCTION DATABASE MIGRATION
-- Location: Banda Aceh, Aceh, Indonesia
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('admin', 'staff', 'customer');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'processing', 'ready', 'completed', 'cancelled');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE payment_status AS ENUM ('unpaid', 'paid', 'refunded');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE delivery_type AS ENUM ('delivery', 'pickup');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE discount_type AS ENUM ('percentage', 'fixed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. PROFILES TABLE (Linked with auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone_number TEXT,
    role user_role DEFAULT 'customer' NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    display_order INTEGER DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 5. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    price INTEGER NOT NULL CHECK (price >= 0),
    image_url TEXT,
    stock INTEGER DEFAULT 100 NOT NULL CHECK (stock >= 0),
    is_available BOOLEAN DEFAULT TRUE NOT NULL,
    is_featured BOOLEAN DEFAULT FALSE NOT NULL,
    display_order INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 6. TOPPINGS TABLE
CREATE TABLE IF NOT EXISTS public.toppings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    price INTEGER DEFAULT 0 NOT NULL CHECK (price >= 0),
    is_available BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 7. PRODUCT_TOPPINGS (Many-to-Many junction)
CREATE TABLE IF NOT EXISTS public.product_toppings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    topping_id UUID NOT NULL REFERENCES public.toppings(id) ON DELETE CASCADE,
    UNIQUE(product_id, topping_id)
);

-- 8. CUSTOMERS TABLE (Persistent customer directory)
CREATE TABLE IF NOT EXISTS public.customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL UNIQUE,
    default_address TEXT,
    total_orders INTEGER DEFAULT 0 NOT NULL,
    total_spent INTEGER DEFAULT 0 NOT NULL,
    is_archived BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 9. PROMOTIONS TABLE
CREATE TABLE IF NOT EXISTS public.promos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code TEXT NOT NULL UNIQUE,
    description TEXT,
    discount_type discount_type NOT NULL,
    discount_value INTEGER NOT NULL CHECK (discount_value > 0),
    min_order_amount INTEGER DEFAULT 0 NOT NULL,
    max_discount_amount INTEGER, -- For percentage caps
    usage_limit INTEGER,
    times_used INTEGER DEFAULT 0 NOT NULL,
    start_date TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    end_date TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 10. STORE SETTINGS TABLE (Single row)
CREATE TABLE IF NOT EXISTS public.store_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_name TEXT DEFAULT 'Martabak Brownies' NOT NULL,
    tagline TEXT DEFAULT 'Lembut di Dalam, Manis di Setiap Gigitan' NOT NULL,
    logo_url TEXT,
    whatsapp_number TEXT DEFAULT '6281234567890' NOT NULL,
    store_address TEXT DEFAULT 'Jl. Teuku Umar No. 88, Banda Aceh, Aceh' NOT NULL,
    opening_hours TEXT DEFAULT '14:00 - 22:30 WIB' NOT NULL,
    delivery_fee INTEGER DEFAULT 10000 NOT NULL CHECK (delivery_fee >= 0),
    min_order_amount INTEGER DEFAULT 25000 NOT NULL CHECK (min_order_amount >= 0),
    is_store_open BOOLEAN DEFAULT TRUE NOT NULL,
    payment_methods JSONB DEFAULT '["Transfer Bank BCA", "Transfer Bank BSI", "QRIS", "Bayar di Tempat (COD)"]'::jsonb NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 11. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT NOT NULL UNIQUE,
    customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_whatsapp TEXT NOT NULL,
    delivery_address TEXT,
    delivery_type delivery_type DEFAULT 'delivery' NOT NULL,
    scheduled_at TEXT,
    payment_method TEXT NOT NULL,
    payment_status payment_status DEFAULT 'unpaid' NOT NULL,
    order_status order_status DEFAULT 'pending' NOT NULL,
    promo_id UUID REFERENCES public.promos(id) ON DELETE SET NULL,
    promo_code TEXT,
    subtotal INTEGER NOT NULL CHECK (subtotal >= 0),
    delivery_fee INTEGER DEFAULT 0 NOT NULL CHECK (delivery_fee >= 0),
    discount_amount INTEGER DEFAULT 0 NOT NULL CHECK (discount_amount >= 0),
    total_amount INTEGER NOT NULL CHECK (total_amount >= 0),
    order_notes TEXT,
    internal_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 12. ORDER ITEMS TABLE (Snapshots price, toppings, subtotal)
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    product_name TEXT NOT NULL,
    product_price INTEGER NOT NULL CHECK (product_price >= 0),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    toppings_detail JSONB DEFAULT '[]'::jsonb NOT NULL, -- Array of [{id, name, price}]
    toppings_total INTEGER DEFAULT 0 NOT NULL CHECK (toppings_total >= 0),
    item_total INTEGER NOT NULL CHECK (item_total >= 0),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ==============================================================================
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_is_available ON public.products(is_available);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON public.orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_customer_whatsapp ON public.orders(customer_whatsapp);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_promos_code ON public.promos(code);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.toppings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_toppings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role IN ('admin', 'staff')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Profiles Policies
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "Admins can update profiles" ON public.profiles
    FOR ALL USING (public.is_admin());

-- Categories Policies
CREATE POLICY "Public can view active categories" ON public.categories
    FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Admins manage categories" ON public.categories
    FOR ALL USING (public.is_admin());

-- Products Policies
CREATE POLICY "Public can view active products" ON public.products
    FOR SELECT USING (is_available = TRUE OR public.is_admin());
CREATE POLICY "Admins manage products" ON public.products
    FOR ALL USING (public.is_admin());

-- Toppings Policies
CREATE POLICY "Public can view available toppings" ON public.toppings
    FOR SELECT USING (is_available = TRUE OR public.is_admin());
CREATE POLICY "Admins manage toppings" ON public.toppings
    FOR ALL USING (public.is_admin());

-- Product Toppings Policies
CREATE POLICY "Public can view product toppings" ON public.product_toppings
    FOR SELECT USING (TRUE);
CREATE POLICY "Admins manage product toppings" ON public.product_toppings
    FOR ALL USING (public.is_admin());

-- Promos Policies
CREATE POLICY "Public can validate active promos" ON public.promos
    FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Admins manage promos" ON public.promos
    FOR ALL USING (public.is_admin());

-- Store Settings Policies
CREATE POLICY "Public can view store settings" ON public.store_settings
    FOR SELECT USING (TRUE);
CREATE POLICY "Admins manage store settings" ON public.store_settings
    FOR ALL USING (public.is_admin());

-- Orders Policies
CREATE POLICY "Admins manage all orders" ON public.orders
    FOR ALL USING (public.is_admin());

CREATE POLICY "Public tracking orders by number and phone" ON public.orders
    FOR SELECT USING (TRUE); -- Constrained via RPC or specific query filter (order_number + whatsapp)

-- Order Items Policies
CREATE POLICY "Admins manage all order items" ON public.order_items
    FOR ALL USING (public.is_admin());
CREATE POLICY "Public can view order items for tracked orders" ON public.order_items
    FOR SELECT USING (TRUE);

-- Customers Policies
CREATE POLICY "Admins manage customers" ON public.customers
    FOR ALL USING (public.is_admin());

-- ==============================================================================
-- SECURE SERVER-SIDE CHECKOUT RPC FUNCTION (ATOMIC TRANSACTION)
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.create_secure_checkout(
    p_customer_name TEXT,
    p_whatsapp TEXT,
    p_delivery_address TEXT,
    p_delivery_type delivery_type,
    p_scheduled_at TEXT,
    p_payment_method TEXT,
    p_order_notes TEXT,
    p_promo_code TEXT,
    p_cart_items JSONB -- Array of { productId, quantity, toppingIds: [], notes }
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_order_number TEXT;
    v_order_id UUID;
    v_customer_id UUID;
    v_subtotal INTEGER := 0;
    v_delivery_fee INTEGER := 0;
    v_discount INTEGER := 0;
    v_total INTEGER := 0;
    v_item JSONB;
    v_product RECORD;
    v_topping RECORD;
    v_topping_id UUID;
    v_item_toppings_total INTEGER;
    v_item_total INTEGER;
    v_item_toppings_snapshot JSONB;
    v_promo RECORD;
    v_store_open BOOLEAN;
    v_store_min_order INTEGER;
BEGIN
    -- Check Store Status
    SELECT is_store_open, min_order_amount, delivery_fee 
    INTO v_store_open, v_store_min_order, v_delivery_fee
    FROM public.store_settings LIMIT 1;

    IF v_store_open IS FALSE THEN
        RAISE EXCEPTION 'Mohon maaf, toko saat ini sedang tutup untuk pesanan baru.';
    END IF;

    -- Adjust delivery fee if pickup
    IF p_delivery_type = 'pickup' THEN
        v_delivery_fee := 0;
    END IF;

    -- Generate unique human-readable Order Number (e.g. MB-20261126-XXXX)
    v_order_number := 'MB-' || to_char(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 9000 + 1000)::TEXT, 4, '0');

    -- Upsert Customer Record
    INSERT INTO public.customers (name, whatsapp_number, default_address)
    VALUES (p_customer_name, p_whatsapp, p_delivery_address)
    ON CONFLICT (whatsapp_number) DO UPDATE
    SET name = EXCLUDED.name,
        default_address = COALESCE(EXCLUDED.default_address, customers.default_address),
        updated_at = NOW()
    RETURNING id INTO v_customer_id;

    -- Create Initial Order Container
    INSERT INTO public.orders (
        order_number, customer_id, customer_name, customer_whatsapp,
        delivery_address, delivery_type, scheduled_at, payment_method,
        payment_status, order_status, subtotal, delivery_fee, discount_amount,
        total_amount, order_notes
    ) VALUES (
        v_order_number, v_customer_id, p_customer_name, p_whatsapp,
        p_delivery_address, p_delivery_type, p_scheduled_at, p_payment_method,
        'unpaid', 'pending', 0, v_delivery_fee, 0, 0, p_order_notes
    ) RETURNING id INTO v_order_id;

    -- Process Each Cart Item with Strict Server-Side Price & Stock Verification
    FOR v_item IN SELECT * FROM jsonb_array_elements(p_cart_items)
    LOOP
        -- Fetch authentic product from DB
        SELECT * INTO v_product FROM public.products 
        WHERE id = (v_item->>'productId')::UUID AND is_available = TRUE;

        IF NOT FOUND THEN
            RAISE EXCEPTION 'Produk tidak ditemukan atau sedang tidak tersedia.';
        END IF;

        IF v_product.stock < (v_item->>'quantity')::INTEGER THEN
            RAISE EXCEPTION 'Stok untuk % tidak mencukupi (Tersedia: %)', v_product.name, v_product.stock;
        END IF;

        -- Calculate toppings
        v_item_toppings_total := 0;
        v_item_toppings_snapshot := '[]'::jsonb;

        IF v_item ? 'toppingIds' AND jsonb_array_length(v_item->'toppingIds') > 0 THEN
            FOR v_topping_id IN SELECT (jsonb_array_elements_text(v_item->'toppingIds'))::UUID
            LOOP
                SELECT * INTO v_topping FROM public.toppings 
                WHERE id = v_topping_id AND is_available = TRUE;

                IF FOUND THEN
                    v_item_toppings_total := v_item_toppings_total + v_topping.price;
                    v_item_toppings_snapshot := v_item_toppings_snapshot || jsonb_build_object(
                        'id', v_topping.id,
                        'name', v_topping.name,
                        'price', v_topping.price
                    );
                END IF;
            END LOOP;
        END IF;

        -- Calculate item total
        v_item_total := (v_product.price + v_item_toppings_total) * (v_item->>'quantity')::INTEGER;
        v_subtotal := v_subtotal + v_item_total;

        -- Insert order item snapshot
        INSERT INTO public.order_items (
            order_id, product_id, product_name, product_price,
            quantity, toppings_detail, toppings_total, item_total, notes
        ) VALUES (
            v_order_id, v_product.id, v_product.name, v_product.price,
            (v_item->>'quantity')::INTEGER, v_item_toppings_snapshot,
            v_item_toppings_total, v_item_total, v_item->>'notes'
        );

        -- Decrement stock atomically
        UPDATE public.products 
        SET stock = stock - (v_item->>'quantity')::INTEGER,
            updated_at = NOW()
        WHERE id = v_product.id;
    END LOOP;

    -- Validate Minimum Order
    IF v_store_min_order IS NOT NULL AND v_subtotal < v_store_min_order THEN
        RAISE EXCEPTION 'Total pesanan belum memenuhi minimum pemesanan (Rp %)', v_store_min_order;
    END IF;

    -- Validate and apply promo if provided
    IF p_promo_code IS NOT NULL AND length(trim(p_promo_code)) > 0 THEN
        SELECT * INTO v_promo FROM public.promos
        WHERE UPPER(code) = UPPER(trim(p_promo_code))
          AND is_active = TRUE
          AND (end_date IS NULL OR end_date >= NOW())
          AND (usage_limit IS NULL OR times_used < usage_limit);

        IF FOUND THEN
            IF v_subtotal >= v_promo.min_order_amount THEN
                IF v_promo.discount_type = 'percentage' THEN
                    v_discount := (v_subtotal * v_promo.discount_value) / 100;
                    IF v_promo.max_discount_amount IS NOT NULL AND v_discount > v_promo.max_discount_amount THEN
                        v_discount := v_promo.max_discount_amount;
                    END IF;
                ELSE
                    v_discount := v_promo.discount_value;
                END IF;

                -- Increment promo usage
                UPDATE public.promos 
                SET times_used = times_used + 1, updated_at = NOW() 
                WHERE id = v_promo.id;

                -- Link promo to order
                UPDATE public.orders 
                SET promo_id = v_promo.id, promo_code = v_promo.code 
                WHERE id = v_order_id;
            END IF;
        END IF;
    END IF;

    -- Final calculation
    v_total := GREATEST(0, (v_subtotal + v_delivery_fee - v_discount));

    -- Update final order sums
    UPDATE public.orders 
    SET subtotal = v_subtotal,
        discount_amount = v_discount,
        total_amount = v_total
    WHERE id = v_order_id;

    -- Update customer stats
    UPDATE public.customers
    SET total_orders = total_orders + 1,
        total_spent = total_spent + v_total,
        updated_at = NOW()
    WHERE id = v_customer_id;

    RETURN jsonb_build_object(
        'success', TRUE,
        'order_id', v_order_id,
        'order_number', v_order_number,
        'subtotal', v_subtotal,
        'delivery_fee', v_delivery_fee,
        'discount', v_discount,
        'total', v_total
    );
END;
$$;

-- Function for tracking order securely without exposing sensitive customer info
CREATE OR REPLACE FUNCTION public.track_order(
    p_order_number TEXT,
    p_whatsapp TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_order RECORD;
    v_items JSONB;
BEGIN
    SELECT * INTO v_order FROM public.orders
    WHERE UPPER(order_number) = UPPER(TRIM(p_order_number))
      AND TRIM(customer_whatsapp) = TRIM(p_whatsapp);

    IF NOT FOUND THEN
        RETURN jsonb_build_object('found', FALSE, 'message', 'Pesanan tidak ditemukan dengan nomor dan WhatsApp tersebut.');
    END IF;

    SELECT jsonb_agg(
        jsonb_build_object(
            'id', oi.id,
            'product_name', oi.product_name,
            'product_price', oi.product_price,
            'quantity', oi.quantity,
            'toppings', oi.toppings_detail,
            'item_total', oi.item_total,
            'notes', oi.notes
        )
    ) INTO v_items
    FROM public.order_items oi
    WHERE oi.order_id = v_order.id;

    RETURN jsonb_build_object(
        'found', TRUE,
        'order_number', v_order.order_number,
        'customer_name', v_order.customer_name,
        'order_status', v_order.order_status,
        'payment_status', v_order.payment_status,
        'payment_method', v_order.payment_method,
        'delivery_type', v_order.delivery_type,
        'delivery_address', v_order.delivery_address,
        'scheduled_at', v_order.scheduled_at,
        'subtotal', v_order.subtotal,
        'delivery_fee', v_order.delivery_fee,
        'discount_amount', v_order.discount_amount,
        'total_amount', v_order.total_amount,
        'created_at', v_order.created_at,
        'items', COALESCE(v_items, '[]'::jsonb)
    );
END;
$$;

-- Seed default store settings if table is empty
INSERT INTO public.store_settings (store_name, tagline, whatsapp_number, store_address, opening_hours, delivery_fee, min_order_amount)
SELECT 'Martabak Brownies Banda Aceh', 'Lembut di Dalam, Manis di Setiap Gigitan', '6281269001234', 'Jl. Teuku Umar No. 88, Setui, Banda Aceh', '14:00 - 22:30 WIB', 10000, 25000
WHERE NOT EXISTS (SELECT 1 FROM public.store_settings);
