import React, { useEffect, useState } from 'react';
import { getAdminOrders, getProducts } from '@/services/api';
import { Order, Product } from '@/types';
import { formatIDR, formatDate } from '@/lib/utils';
import { 
  DollarSign, 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  ChefHat, 
  TrendingUp, 
  ArrowUpRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboardPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAdminOrders(), getProducts()]).then(([ords, prods]) => {
      setOrders(ords);
      setProducts(prods);
      setLoading(false);
    });
  }, []);

  const totalRevenue = orders
    .filter(o => o.order_status !== 'cancelled')
    .reduce((sum, o) => sum + o.total_amount, 0);

  const pendingCount = orders.filter(o => o.order_status === 'pending').length;
  const processingCount = orders.filter(o => o.order_status === 'processing' || o.order_status === 'confirmed').length;
  const completedCount = orders.filter(o => o.order_status === 'completed').length;

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
          Ringkasan Bisnis & Penjualan
        </h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
          Statistik performa penjualan Martabak Brownies Banda Aceh terkini.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Total Pendapatan</p>
            <p className="font-display font-black text-xl sm:text-2xl text-[#3B2118] mt-1">
              {formatIDR(totalRevenue)}
            </p>
            <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-1">
              <TrendingUp className="w-3 h-3" /> Akumulasi Transaksi
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center font-bold">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Pesanan Masuk</p>
            <p className="font-display font-black text-xl sm:text-2xl text-[#3B2118] mt-1">
              {pendingCount}
            </p>
            <span className="text-[11px] text-amber-600 font-semibold mt-1 block">
              Perlu Konfirmasi Segera
            </span>
          </div>
          <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Sedang Diproses</p>
            <p className="font-display font-black text-xl sm:text-2xl text-[#3B2118] mt-1">
              {processingCount}
            </p>
            <span className="text-[11px] text-blue-600 font-semibold mt-1 block">
              Dalam Panggang / Siap Kirim
            </span>
          </div>
          <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center font-bold">
            <ChefHat className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Pesanan Selesai</p>
            <p className="font-display font-black text-xl sm:text-2xl text-[#3B2118] mt-1">
              {completedCount}
            </p>
            <span className="text-[11px] text-stone-500 font-semibold mt-1 block">
              Dari {orders.length} Total Transaksi
            </span>
          </div>
          <div className="w-12 h-12 bg-stone-100 text-stone-700 rounded-2xl flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Grid: Recent Orders & Best Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Orders Table */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4">
            <h2 className="font-display font-bold text-lg text-[#3B2118]">
              Pesanan Terbaru
            </h2>
            <Link
              to="/admin/orders"
              className="text-xs font-bold text-[#6B3E2E] hover:underline flex items-center gap-1"
            >
              Lihat Semua ({orders.length}) <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="text-stone-400 text-xs py-8 text-center">Belum ada pesanan yang tercatat.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-stone-100 text-stone-400 font-semibold uppercase text-[10px]">
                    <th className="pb-3">No. Pesanan</th>
                    <th className="pb-3">Pelanggan</th>
                    <th className="pb-3">Total</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {recentOrders.map(order => (
                    <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                      <td className="py-3 font-bold text-[#3B2118]">
                        <Link to="/admin/orders" className="hover:underline">
                          {order.order_number}
                        </Link>
                      </td>
                      <td className="py-3 text-stone-600">
                        {order.customer_name}
                      </td>
                      <td className="py-3 font-semibold text-[#6B3E2E]">
                        {formatIDR(order.total_amount)}
                      </td>
                      <td className="py-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          order.order_status === 'completed'
                            ? 'bg-emerald-100 text-emerald-700'
                            : order.order_status === 'pending'
                            ? 'bg-amber-100 text-amber-700'
                            : order.order_status === 'cancelled'
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {order.order_status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Best Selling Products */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <div className="border-b border-stone-100 pb-4">
            <h2 className="font-display font-bold text-lg text-[#3B2118]">
              Menu Terpopuler
            </h2>
            <p className="text-stone-400 text-xs">Varian martabak brownies favorit</p>
          </div>

          <div className="space-y-4">
            {products.slice(0, 4).map(prod => (
              <div key={prod.id} className="flex items-center gap-3">
                <img
                  src={prod.image_url}
                  alt={prod.name}
                  className="w-12 h-12 rounded-xl object-cover bg-stone-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-xs sm:text-sm text-[#3B2118] truncate">
                    {prod.name}
                  </p>
                  <p className="text-[11px] text-[#C58B4E] font-semibold">
                    {formatIDR(prod.price)}
                  </p>
                </div>
                <span className="text-[11px] text-stone-500 font-semibold">
                  Sisa: {prod.stock}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/admin/products"
            className="block text-center text-xs font-bold text-[#6B3E2E] hover:underline pt-2"
          >
            Kelola Stok & Menu →
          </Link>
        </div>

      </div>

    </div>
  );
};
