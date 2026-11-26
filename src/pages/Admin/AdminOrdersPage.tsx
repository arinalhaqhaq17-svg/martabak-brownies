import React, { useEffect, useState } from 'react';
import { getAdminOrders, updateOrderStatus } from '@/services/api';
import { Order, OrderStatus, PaymentStatus } from '@/types';
import { formatIDR, formatDate } from '@/lib/utils';
import { Search, Filter, CheckCircle2, XCircle, Clock, Truck, ChefHat, Eye, MessageCircle } from 'lucide-react';

export const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const fetchOrders = () => {
    getAdminOrders().then(ords => {
      setOrders(ords);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    await updateOrderStatus(orderId, newStatus);
    fetchOrders();
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, order_status: newStatus });
    }
  };

  const handlePaymentChange = async (orderId: string, newPayment: PaymentStatus) => {
    await updateOrderStatus(orderId, selectedOrder?.order_status || 'pending', newPayment);
    fetchOrders();
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, payment_status: newPayment });
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchSearch = o.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        o.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        o.customer_whatsapp.includes(searchTerm);
    const matchStatus = statusFilter === 'all' || o.order_status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Kelola Pesanan Masuk
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Pantau proses memasak, status pembayaran, konfirmasi, dan histori pelanggan.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-stone-200">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari no order, nama, atau whatsapp..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm outline-none focus:border-[#C58B4E]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {['all', 'pending', 'confirmed', 'processing', 'ready', 'completed', 'cancelled'].map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors ${
                statusFilter === st
                  ? 'bg-[#3B2118] text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {st === 'all' ? 'Semua' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px] font-bold">
              <tr>
                <th className="p-4">No. Pesanan</th>
                <th className="p-4">Tanggal & Jam</th>
                <th className="p-4">Pelanggan</th>
                <th className="p-4">Pengiriman</th>
                <th className="p-4">Total</th>
                <th className="p-4">Bayar</th>
                <th className="p-4">Status Pesanan</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-stone-400">
                    Tidak ada pesanan ditemukan.
                  </td>
                </tr>
              ) : (
                filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                    <td className="p-4 font-bold text-[#3B2118]">
                      {order.order_number}
                    </td>
                    <td className="p-4 text-stone-500 text-xs">
                      {formatDate(order.created_at)}
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-stone-800">{order.customer_name}</p>
                      <p className="text-[11px] text-stone-400">{order.customer_whatsapp}</p>
                    </td>
                    <td className="p-4 capitalize text-stone-600">
                      {order.delivery_type === 'delivery' ? 'Kurir Antar' : 'Ambil di Toko'}
                    </td>
                    <td className="p-4 font-bold text-[#6B3E2E]">
                      {formatIDR(order.total_amount)}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        order.payment_status === 'paid'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {order.payment_status}
                      </span>
                    </td>
                    <td className="p-4">
                      <select
                        value={order.order_status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                        className="p-1 rounded border border-stone-300 text-xs font-semibold uppercase bg-white cursor-pointer"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="ready">Ready</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="bg-stone-100 hover:bg-[#6B3E2E] hover:text-white p-2 rounded-lg text-stone-600 transition-colors"
                        title="Lihat Detail Pesanan"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <div>
                <span className="text-xs text-stone-400 font-semibold block">Rincian Lengkap Pesanan</span>
                <h2 className="font-display font-black text-xl text-[#3B2118]">
                  {selectedOrder.order_number}
                </h2>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm bg-stone-50 p-4 rounded-2xl border border-stone-200">
              <div>
                <p className="text-stone-400 text-xs">Pemesan:</p>
                <p className="font-bold text-stone-800">{selectedOrder.customer_name}</p>
                <p className="text-stone-600">{selectedOrder.customer_whatsapp}</p>
                <a
                  href={`https://wa.me/${selectedOrder.customer_whatsapp.replace(/\D/g, '')}?text=Halo%20kak%20${encodeURIComponent(selectedOrder.customer_name)},%20kami%20dari%20Martabak%20Brownies%20ingin%20mengabarkan%20pesanan%20${selectedOrder.order_number}...`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Chat WhatsApp Pelanggan
                </a>
              </div>

              <div>
                <p className="text-stone-400 text-xs">Alamat & Pengantaran:</p>
                <p className="font-bold text-stone-800 capitalize">{selectedOrder.delivery_type}</p>
                <p className="text-stone-600">{selectedOrder.delivery_address || '-'}</p>
                <p className="text-stone-500 mt-1">Jadwal: {selectedOrder.scheduled_at || 'Segera'}</p>
              </div>
            </div>

            {/* Items */}
            <div>
              <h3 className="font-display font-bold text-sm text-[#3B2118] mb-2">Item Menu:</h3>
              <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="p-3 text-xs sm:text-sm flex justify-between bg-white">
                    <div>
                      <p className="font-bold text-stone-800">{item.product_name} x{item.quantity}</p>
                      {item.toppings?.length > 0 && (
                        <p className="text-[11px] text-stone-500">Topping: {item.toppings.map(t => t.name).join(', ')}</p>
                      )}
                      {item.notes && (
                        <p className="text-[11px] italic text-stone-400 mt-0.5">Catatan: {item.notes}</p>
                      )}
                    </div>
                    <span className="font-bold text-[#6B3E2E]">{formatIDR(item.item_total)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing breakdown */}
            <div className="bg-stone-50 p-4 rounded-xl text-xs sm:text-sm space-y-1.5 border border-stone-200">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatIDR(selectedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Ongkos Kirim:</span>
                <span>{formatIDR(selectedOrder.delivery_fee)}</span>
              </div>
              {selectedOrder.discount_amount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Diskon:</span>
                  <span>-{formatIDR(selectedOrder.discount_amount)}</span>
                </div>
              )}
              <div className="border-t border-stone-200 pt-1.5 flex justify-between font-bold text-sm text-[#3B2118]">
                <span>Total Akhir:</span>
                <span className="text-[#6B3E2E]">{formatIDR(selectedOrder.total_amount)}</span>
              </div>
            </div>

            {/* Quick Status Control Inside Modal */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-stone-600 mb-1">Status Pembayaran</label>
                <select
                  value={selectedOrder.payment_status}
                  onChange={(e) => handlePaymentChange(selectedOrder.id, e.target.value as PaymentStatus)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-bold uppercase"
                >
                  <option value="unpaid">Belum Dibayar (Unpaid)</option>
                  <option value="paid">Lunas (Paid)</option>
                  <option value="refunded">Refund</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-xs font-semibold text-stone-600 mb-1">Status Pengerjaan</label>
                <select
                  value={selectedOrder.order_status}
                  onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value as OrderStatus)}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-xs font-bold uppercase"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="ready">Ready</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
