import React, { useEffect, useState } from 'react';
import { getAdminOrders } from '@/services/api';
import { Order } from '@/types';
import { formatIDR, formatDate } from '@/lib/utils';
import { Download, Calendar, TrendingUp, DollarSign, ShoppingBag } from 'lucide-react';

export const AdminReportsPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [dateRange, setDateRange] = useState<'all' | 'today' | 'week' | 'month'>('all');

  useEffect(() => {
    getAdminOrders().then(setOrders);
  }, []);

  const now = new Date();
  const filteredOrders = orders.filter(o => {
    if (o.order_status === 'cancelled') return false;
    const orderDate = new Date(o.created_at);
    if (dateRange === 'today') {
      return orderDate.toDateString() === now.toDateString();
    }
    if (dateRange === 'week') {
      const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return orderDate >= oneWeekAgo;
    }
    if (dateRange === 'month') {
      return orderDate.getMonth() === now.getMonth() && orderDate.getFullYear() === now.getFullYear();
    }
    return true;
  });

  const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.total_amount, 0);
  const totalSubtotal = filteredOrders.reduce((sum, o) => sum + o.subtotal, 0);
  const totalDelivery = filteredOrders.reduce((sum, o) => sum + o.delivery_fee, 0);
  const totalDiscounts = filteredOrders.reduce((sum, o) => sum + o.discount_amount, 0);

  const exportCSV = () => {
    const headers = ['Nomor Pesanan', 'Tanggal', 'Nama Pelanggan', 'WhatsApp', 'Tipe Kirim', 'Subtotal', 'Ongkir', 'Diskon', 'Total Akhir', 'Metode Bayar', 'Status Bayar', 'Status Pesanan'];
    const rows = filteredOrders.map(o => [
      o.order_number,
      `"${o.created_at}"`,
      `"${o.customer_name}"`,
      `"${o.customer_whatsapp}"`,
      o.delivery_type,
      o.subtotal,
      o.delivery_fee,
      o.discount_amount,
      o.total_amount,
      `"${o.payment_method}"`,
      o.payment_status,
      o.order_status
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `laporan-penjualan-martabak-brownies-${dateRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Laporan Finansial & Penjualan
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Analisis omset harian, mingguan, bulanan, dan ekspor data CSV transaksi.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Ekspor Laporan CSV</span>
        </button>
      </div>

      {/* Date Filter Tabs */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-stone-200 w-fit">
        {[
          { key: 'all', label: 'Semua Periode' },
          { key: 'today', label: 'Hari Ini' },
          { key: 'week', label: '7 Hari Terakhir' },
          { key: 'month', label: 'Bulan Ini' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setDateRange(tab.key as any)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              dateRange === tab.key ? 'bg-[#3B2118] text-white shadow-xs' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <span className="text-xs text-stone-500 font-semibold block">Total Omset Bersih</span>
          <span className="font-display font-black text-xl text-[#3B2118] mt-1 block">{formatIDR(totalRevenue)}</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <span className="text-xs text-stone-500 font-semibold block">Total Transaksi Selesai</span>
          <span className="font-display font-black text-xl text-emerald-700 mt-1 block">{filteredOrders.length} Pesanan</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <span className="text-xs text-stone-500 font-semibold block">Total Ongkos Kirim Terkumpul</span>
          <span className="font-display font-black text-xl text-stone-700 mt-1 block">{formatIDR(totalDelivery)}</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <span className="text-xs text-stone-500 font-semibold block">Total Diskon Diberikan</span>
          <span className="font-display font-black text-xl text-rose-600 mt-1 block">{formatIDR(totalDiscounts)}</span>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-stone-200 font-bold text-sm text-[#3B2118]">
          Detail Transaksi Periode Terpilih ({filteredOrders.length} Baris Data)
        </div>
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px] font-bold">
            <tr>
              <th className="p-3.5">No. Pesanan</th>
              <th className="p-3.5">Waktu</th>
              <th className="p-3.5">Pelanggan</th>
              <th className="p-3.5">Subtotal</th>
              <th className="p-3.5">Diskon</th>
              <th className="p-3.5">Ongkir</th>
              <th className="p-3.5">Total Bayar</th>
              <th className="p-3.5">Metode</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filteredOrders.map(o => (
              <tr key={o.id} className="hover:bg-stone-50">
                <td className="p-3.5 font-bold text-[#3B2118]">{o.order_number}</td>
                <td className="p-3.5 text-stone-500 text-xs">{formatDate(o.created_at)}</td>
                <td className="p-3.5 text-stone-700">{o.customer_name}</td>
                <td className="p-3.5">{formatIDR(o.subtotal)}</td>
                <td className="p-3.5 text-rose-500">{o.discount_amount > 0 ? `-${formatIDR(o.discount_amount)}` : '-'}</td>
                <td className="p-3.5 text-stone-500">{formatIDR(o.delivery_fee)}</td>
                <td className="p-3.5 font-bold text-[#6B3E2E]">{formatIDR(o.total_amount)}</td>
                <td className="p-3.5 text-stone-600">{o.payment_method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
