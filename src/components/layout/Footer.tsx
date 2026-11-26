import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Instagram, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#3B2118] text-[#FFF5E8] border-t border-[#6B3E2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md bg-[#FFF5E8] p-0.5 border border-[#C58B4E]/30 shrink-0">
                <img
                  src="/images/logo-martabak-brownies.jpg"
                  alt="Logo Martabak Brownies"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Martabak Brownis
              </span>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed">
              "Lembut di Dalam, Manis di Setiap Gigitan."
              Perpaduan kemewahan kue brownies cokelat pekat dengan tekstur empuk legit martabak manis khas nusantara.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg text-[#C58B4E] mb-4">Navigasi Cepat</h3>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li><Link to="/" className="hover:text-white transition-colors">Beranda</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Semua Menu</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Keranjang Pesanan</Link></li>
              <li><Link to="/tracking" className="hover:text-white transition-colors">Lacak Pesanan Kamu</Link></li>
              <li><Link to="/admin" className="hover:text-[#C58B4E] transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Store Info */}
          <div>
            <h3 className="font-display font-semibold text-lg text-[#C58B4E] mb-4">Outlet Kami</h3>
            <ul className="space-y-3 text-sm text-stone-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#C58B4E] shrink-0 mt-0.5" />
                <span>Jl. Teuku Umar No. 88, Setui, Banda Aceh, Aceh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C58B4E] shrink-0" />
                <span>Buka: Setiap Hari, 14:00 - 22:30 WIB</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C58B4E] shrink-0" />
                <span>CS WhatsApp: +62 812-6900-1234</span>
              </li>
            </ul>
          </div>

          {/* Guarantee / Delivery */}
          <div>
            <h3 className="font-display font-semibold text-lg text-[#C58B4E] mb-4">Layanan Pengiriman</h3>
            <p className="text-xs text-stone-300 leading-relaxed mb-3">
              Melayani pengiriman instan se-kota Banda Aceh & Aceh Besar sekitarnya serta opsi Pick-up langsung di gerai kami.
            </p>
            <div className="bg-[#6B3E2E]/50 p-3.5 rounded-lg border border-[#C58B4E]/20 text-xs text-stone-200">
              ✨ Freshly Baked Everyday: Dipanggang langsung sesaat setelah kamu melakukan pesanan!
            </div>
          </div>

        </div>

        <div className="border-t border-[#6B3E2E] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>© {new Date().getFullYear()} Martabak Brownies Banda Aceh. Seluruh Hak Cipta Dilindungi.</p>
          <p className="flex items-center gap-1">
            Dibuat dengan <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> untuk pecinta cokelat Aceh
          </p>
        </div>
      </div>
    </footer>
  );
};
