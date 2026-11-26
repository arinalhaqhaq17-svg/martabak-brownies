import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Layers, 
  Cookie, 
  ClipboardList, 
  Users, 
  Tag, 
  BarChart3, 
  Settings, 
  LogOut, 
  ExternalLink 
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { profile, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    { to: '/admin/dashboard', label: 'Ringkasan', icon: LayoutDashboard },
    { to: '/admin/orders', label: 'Kelola Pesanan', icon: ClipboardList },
    { to: '/admin/products', label: 'Katalog Menu', icon: ShoppingBag },
    { to: '/admin/categories', label: 'Kategori', icon: Layers },
    { to: '/admin/toppings', label: 'Topping', icon: Cookie },
    { to: '/admin/customers', label: 'Pelanggan', icon: Users },
    { to: '/admin/promos', label: 'Promosi & Diskon', icon: Tag },
    { to: '/admin/reports', label: 'Laporan Penjualan', icon: BarChart3 },
    { to: '/admin/settings', label: 'Pengaturan Toko', icon: Settings },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#3B2118] text-[#FFF5E8] flex flex-col shrink-0">
        
        {/* Brand Header */}
        <div className="p-5 border-b border-[#6B3E2E] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#FFF5E8] p-0.5 border border-[#C58B4E]/30 shrink-0">
              <img
                src="/images/logo-martabak-brownies.jpg"
                alt="Logo Martabak Brownies"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div>
              <div className="font-display font-black text-lg text-white leading-tight">
                Martabak Brownis
              </div>
              <span className="text-[10px] text-[#C58B4E] uppercase font-bold tracking-wider block">
                Admin Control Panel
              </span>
            </div>
          </div>
          <Link to="/" target="_blank" className="text-stone-300 hover:text-white" title="Buka Toko">
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>

        {/* User Info Card */}
        <div className="px-6 py-4 bg-[#6B3E2E]/40 border-b border-[#6B3E2E] text-xs">
          <p className="text-stone-400">Masuk sebagai:</p>
          <p className="font-bold text-white truncate">{profile?.full_name || 'Administrator'}</p>
          <span className="inline-block mt-1 bg-[#C58B4E]/30 text-[#FFF5E8] px-2 py-0.5 rounded text-[10px] font-bold uppercase">
            {profile?.role || 'Admin'}
          </span>
        </div>

        {/* Links */}
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#6B3E2E] text-[#FFF5E8] shadow-sm'
                    : 'text-stone-300 hover:bg-[#6B3E2E]/50 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#C58B4E]' : 'text-stone-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Bottom */}
        <div className="p-4 border-t border-[#6B3E2E]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-rose-300 hover:bg-rose-950/40 hover:text-rose-200 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar / Logout</span>
          </button>
        </div>

      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto max-h-screen">
        <Outlet />
      </main>

    </div>
  );
};
