# Martabak Brownies - Online Ordering Platform
> **Tagline:** *"Lembut di Dalam, Manis di Setiap Gigitan"*  
> **Lokasi:** Banda Aceh, Aceh, Indonesia

Website e-commerce pemesanan online Martabak Brownies premium dengan arsitektur modern full-stack, desain responsif, keranjang belanja interaktif, kalkulasi transaksi server-side yang aman, pelacakan pesanan realtime, integrasi konfirmasi WhatsApp, dan Admin Dashboard lengkap untuk pengelolaan operasional bisnis.

---

## 🌟 Fitur Utama

### 1. Customer Storefront
- **Beranda (Home):** Hero banner makanan realistis, highlight produk unggulan, jaminan mutu halal & fresh, langkah order, dan ulasan pelanggan.
- **Katalog Menu (Product Catalog):** Pencarian produk dinamis, filter kategori, badge ketersediaan/stok, dan navigasi detail produk.
- **Detail Kustomisasi (Product Detail):** Kustomisasi topping melimpah (Keju, Nutella, Almond, Ovomaltine, dll.), pemilihan jumlah, catatan khusus untuk kasir.
- **Keranjang Belanja (Shopping Cart):** Sinkronisasi `localStorage`, kalkulasi harga akurat, penyesuaian porsi.
- **Checkout:** Pilihan kurir delivery se-Banda Aceh atau Pick-up gerai, kode promo kupon diskon (persen & nominal rupiah), pemilihan metode bayar (BCA, BSI Aceh, QRIS, COD), pembuatan nomor order unik (`MB-YYYYMMDD-XXXX`).
- **Lacak Pesanan (Order Tracking):** Tracking progres 5 tahapan (*Pending → Confirmed → Processing → Ready → Completed / Cancelled*) dengan proteksi nomor order & WhatsApp pemesan.
- **Integrasi WhatsApp:** Satu klik konfirmasi rincian pesanan langsung ke nomor WhatsApp toko yang dapat dikonfigurasi melalui database.

### 2. Admin Dashboard (`/admin`)
- **Autentikasi Aman:** Supabase Auth berbasis role (`admin` / `staff`). Tersedia fallback demo admin (`admin@martabak.com` / `admin123`).
- **Dashboard Metrics:** Total omset pendapatan, pesanan aktif, pesanan selesai, dan menu terlaris.
- **Kelola Pesanan (Order Management):** Filter status, pencarian, update status pengerjaan oven, update status bayar, rincian item, dan tautan chat WA pelanggan.
- **Kelola Menu (Product CRUD):** Tambah, edit harga, kontrol stok harian, ketersediaan, upload foto, dan flag menu favorit.
- **Kelola Kategori & Topping (CRUD):** Pengaturan kategori menu dan varian topping ekstra.
- **Database Pelanggan:** Histori pemesanan, total belanja pelanggan, dan pengarsipan akun.
- **Kupon & Promosi:** Diskon persentase, potongan harga langsung, minimal order, dan kuota pemakaian.
- **Laporan Penjualan & Ekspor CSV:** Filter harian, mingguan, bulanan, serta unduh rekap data CSV untuk pencatatan keuangan.
- **Pengaturan Gerai (Store Settings):** Ubah nama toko, alamat gerai, jam buka-tutup, ongkos kirim, switch toko buka/tutup, dan nomor WhatsApp CS.

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite, TypeScript
- **Styling:** Tailwind CSS, Custom Brownie Color Palette (`#3B2118`, `#6B3E2E`, `#C58B4E`, `#FFF5E8`)
- **Icons:** Lucide React
- **Routing:** React Router DOM v6
- **Database & Auth:** Supabase PostgreSQL, Row Level Security (RLS), Stored Procedures (RPC)
- **Deployment:** Vercel Ready (dengan fallback SPA `vercel.json`)

---

## 📁 Struktur Direktori

```
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── admin/              # Layout admin, protected route guard
│   │   ├── common/             # UI helpers
│   │   ├── layout/             # Navbar, Footer, Customer layout
│   │   └── products/           # ProductCard & visual cards
│   ├── contexts/
│   │   ├── AuthContext.tsx     # Session & role-based authentication
│   │   └── CartContext.tsx     # Shopping cart with localStorage persistence
│   ├── lib/
│   │   ├── supabase.ts         # Supabase client setup & status check
│   │   └── utils.ts            # IDR currency & date formatting utilities
│   ├── pages/
│   │   ├── Admin/              # Dashboard, Orders, Products, Toppings, Promos, Reports, Settings
│   │   ├── Cart/               # Keranjang pesanan
│   │   ├── Checkout/           # Formulir checkout & sukses konfirmasi
│   │   ├── Home/               # Beranda landing page
│   │   ├── ProductDetail/      # Kustomisasi topping & deskripsi
│   │   ├── Products/           # Katalog menu & filter
│   │   └── Tracking/           # Pelacakan status pesanan
│   ├── routes/
│   │   └── index.tsx           # Route mapping
│   ├── services/
│   │   └── api.ts              # Database abstraction & server checkout RPC
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── supabase/
│   └── migrations/
│       ├── 20240101000000_init_schema.sql  # Schema, RLS, & create_secure_checkout RPC
│       └── 20240101000001_seed_data.sql    # Menu, topping, & promo awal
├── .env.example
├── vercel.json
├── package.json
└── README.md
```

---

## 🚀 Panduan Menjalankan Proyek

### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd umkm
npm install
```

### 2. Konfigurasi Environment Variables
Salin `.env.example` menjadi `.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> **Catatan Pengujian Cepat:**  
> Aplikasi dilengkapi dengan offline/testing fallback handler otomatis. Anda dapat langsung menjalankan `npm run dev` atau build untuk menguji tampilan, keranjang, kalkulasi harga, checkout, tracking, dan portal admin (`admin@martabak.com` / `admin123`) tanpa harus menunggu koneksi remote Supabase.

### 3. Migrasi Database Supabase (Opsional untuk Produksi)
Jalankan file SQL berikut pada menu **SQL Editor** di dashboard Supabase Anda:
1. `supabase/migrations/20240101000000_init_schema.sql` (Membuat tabel, view, RLS, fungsi checkout atomic)
2. `supabase/migrations/20240101000001_seed_data.sql` (Mengisi sampel data menu khas Banda Aceh)

### 4. Menjalankan di Mode Development
```bash
npm run dev
```
Buka browser pada alamat `http://localhost:5173`.

### 5. Kompilasi Produksi (Production Build)
```bash
npm run build
```
Output static files akan berada di direktori `dist/`.

---

## 🚢 Panduan Deploy ke Vercel

1. Hubungkan repository GitHub ke **Vercel**.
2. Pengaturan project:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Masukkan Environment Variables di Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Konfigurasi `vercel.json` sudah disediakan untuk memastikan routing SPA (*Single Page Application*) berjalan lancar tanpa error 404 pada saat refresh halaman.
