-- Seed initial master data for Martabak Brownies

-- 1. Categories
INSERT INTO public.categories (id, name, slug, description, display_order) VALUES
('c1000000-0000-0000-0000-000000000001', 'Signature Martabak Brownies', 'signature-martabak-brownies', 'Varian adonan brownies fudgy lembut dengan racikan cokelat premium khas Banda Aceh', 1),
('c1000000-0000-0000-0000-000000000002', 'Premium Double Topping', 'premium-double-topping', 'Kombinasi 2 rasa topping favorit yang melimpah dan lumer', 2),
('c1000000-0000-0000-0000-000000000003', 'Special Pizza Brownies', 'special-pizza-brownies', 'Martabak brownies 8 potong atau 4 rasa berbeda dalam 1 loyang', 3),
('c1000000-0000-0000-0000-000000000004', 'Minuman & Segar', 'minuman-segar', 'Minuman pendamping nikmat untuk melengkapi santap dessert kamu', 4)
ON CONFLICT (slug) DO NOTHING;

-- 2. Toppings
INSERT INTO public.toppings (id, name, price, is_available) VALUES
('t1000000-0000-0000-0000-000000000001', 'Keju Cheddar Melimpah', 6000, true),
('t1000000-0000-0000-0000-000000000002', 'Cokelat Meises Belgia', 5000, true),
('t1000000-0000-0000-0000-000000000003', 'Kacang Sangrai Karamel', 5000, true),
('t1000000-0000-0000-0000-000000000004', 'Nutella Lumer Asli', 10000, true),
('t1000000-0000-0000-0000-000000000005', 'Ovomaltine Crunchy', 10000, true),
('t1000000-0000-0000-0000-000000000006', 'Matcha Green Tea Glaze', 8000, true),
('t1000000-0000-0000-0000-000000000007', 'Chunky Oreo Crumb', 6000, true),
('t1000000-0000-0000-0000-000000000008', 'Almond Slice Roasted', 8000, true)
ON CONFLICT DO NOTHING;

-- 3. Products
INSERT INTO public.products (id, category_id, name, slug, description, price, image_url, stock, is_available, is_featured, display_order) VALUES
('p1000000-0000-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000001', 'Classic Fudgy Martabak Brownies', 'classic-fudgy-martabak-brownies', 'Adonan martabak brownies original dengan kepekatan cokelat dark Valrhona yang legit dan renyah di tepi.', 45000, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80', 50, true, true, 1),
('p1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000001', 'Martabak Brownies Nutella Almond', 'martabak-brownies-nutella-almond', 'Olesan selai Nutella lumer tebal dipadu potongan kacang almond sangrai yang renyah dan gurih.', 58000, 'https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=800&q=80', 35, true, true, 2),
('p1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000002', 'Double Cheese & Chocolate Blast', 'double-cheese-chocolate-blast', 'Kombinasi klasik legendaris: parutan keju cheddar gunungan dan meises cokelat premium susu kental manis.', 52000, 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80', 40, true, true, 3),
('p1000000-0000-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000002', 'Matcha Cream & Oreo Crunch', 'matcha-cream-oreo-crunch', 'Glaze green tea matcha aroma otentik Jepang dengan taburan crumb Oreo renyah di atas tekstur brownies hangat.', 55000, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', 25, true, false, 4),
('p1000000-0000-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000003', 'Pizza Brownies 8 Rasa Sultan', 'pizza-brownies-8-rasa-sultan', '1 Loyang besar isi 8 slice dengan 8 rasa berbeda: Nutella, Keju, Almond, Oreo, Kacang, Matcha, Red Velvet & Meises.', 75000, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80', 20, true, true, 5),
('p1000000-0000-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000004', 'Kopi Susu Gayo Brownies Chill', 'kopi-susu-gayo-brownies-chill', 'Racikan kopi Arabika Gayo asli Aceh dengan susu segar creamy dan sentuhan sirup gula aren lokal.', 18000, 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80', 60, true, false, 6)
ON CONFLICT (slug) DO NOTHING;

-- 4. Promos
INSERT INTO public.promos (code, description, discount_type, discount_value, min_order_amount, max_discount_amount, is_active) VALUES
('MANISLEZAT', 'Diskon Spesial Pembukaan 15% untuk pelanggan setia Martabak Brownies', 'percentage', 15, 50000, 20000, true),
('ACEHHEMAT', 'Potongan langsung Rp 10.000 untuk pesanan di atas Rp 70.000', 'fixed', 10000, 70000, 10000, true)
ON CONFLICT (code) DO NOTHING;
