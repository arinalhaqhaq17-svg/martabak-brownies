import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, ShieldCheck, PhoneCall } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

export const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#3B2118]/95 backdrop-blur-md text-[#FFF5E8] border-b border-[#6B3E2E] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md group-hover:scale-105 transition-transform bg-[#FFF5E8] p-0.5 border border-[#C58B4E]/30 shrink-0">
              <img
                src="/images/logo-martabak-brownies.jpg"
                alt="Logo Martabak Brownies"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div>
              <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white block leading-tight">
                Martabak Brownis
              </span>
              <span className="text-[11px] text-[#C58B4E] tracking-wider uppercase font-semibold block">
                Banda Aceh • Premium Dessert
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            <Link 
              to="/" 
              className={`transition-colors hover:text-[#C58B4E] ${isActive('/') ? 'text-[#C58B4E] font-semibold' : 'text-stone-200'}`}
            >
              Beranda
            </Link>
            <Link 
              to="/products" 
              className={`transition-colors hover:text-[#C58B4E] ${isActive('/products') ? 'text-[#C58B4E] font-semibold' : 'text-stone-200'}`}
            >
              Menu & Katalog
            </Link>
            <Link 
              to="/tracking" 
              className={`transition-colors hover:text-[#C58B4E] ${isActive('/tracking') ? 'text-[#C58B4E] font-semibold' : 'text-stone-200'}`}
            >
              Lacak Pesanan
            </Link>
            <Link 
              to="/admin" 
              className="flex items-center gap-1.5 text-xs text-stone-300 hover:text-white bg-[#6B3E2E]/60 hover:bg-[#6B3E2E] px-3 py-1.5 rounded-full transition-all border border-[#C58B4E]/30"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#C58B4E]" />
              Portal Admin
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="relative p-2.5 rounded-full bg-[#6B3E2E] hover:bg-[#C58B4E] transition-all text-white flex items-center justify-center shadow"
              aria-label="Keranjang Belanja"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#C58B4E] text-white text-xs font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-[#3B2118] animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-200 hover:text-white hover:bg-[#6B3E2E] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#3B2118] border-b border-[#6B3E2E] px-4 pt-3 pb-6 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg font-medium ${isActive('/') ? 'bg-[#6B3E2E] text-[#C58B4E]' : 'text-stone-200'}`}
          >
            Beranda
          </Link>
          <Link
            to="/products"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg font-medium ${isActive('/products') ? 'bg-[#6B3E2E] text-[#C58B4E]' : 'text-stone-200'}`}
          >
            Menu & Katalog
          </Link>
          <Link
            to="/tracking"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg font-medium ${isActive('/tracking') ? 'bg-[#6B3E2E] text-[#C58B4E]' : 'text-stone-200'}`}
          >
            Lacak Status Pesanan
          </Link>
          <Link
            to="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-stone-300 bg-[#6B3E2E]/40"
          >
            <ShieldCheck className="w-4 h-4 text-[#C58B4E]" />
            Masuk Admin
          </Link>
        </div>
      )}
    </header>
  );
};
