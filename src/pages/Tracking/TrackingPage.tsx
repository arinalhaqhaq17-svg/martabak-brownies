import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { trackOrder, getStoreSettings } from '@/services/api';
import { Order, OrderStatus } from '@/types';
import { formatIDR, formatDate } from '@/lib/utils';
import { Search, PackageCheck, Clock, CheckCircle2, XCircle, ChefHat, Truck, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

export const TrackingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(searchParams.get('order') || '');
  const [whatsapp, setWhatsapp] = useState(searchParams.get('wa') || '');
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [storeWA, setStoreWA] = useState('6281269001234');

  useEffect(() => {
    getStoreSettings().then(s => setStoreWA(s.whatsapp_number));
    if (orderNumber && whatsapp) {
      handleTrack();
    }
  }, []);

  const handleTrack = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!orderNumber.trim() || !whatsapp.trim()) {
      setErrorMessage('Harap masukkan Nomor Pesanan dan Nomor WhatsApp.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setSearched(true);

    try {
      const res = await trackOrder(orderNumber, whatsapp);
      if (!res) {
        setOrder(null);
        setErrorMessage('Pesanan tidak ditemukan. Mohon pastikan Nomor Pesanan dan WhatsApp sesuai dengan saat pemesanan.');
      } else {
        setOrder(res);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Terjadi kesalahan saat melacak pesanan.');
    } finally {
      setLoading(false);
    }
  };

  // Status mapping for progress indicator
  const stages: { key: OrderStatus; label: string; icon: any }[] = [
    { key: 'pending', label: 'Menunggu', icon: Clock },
    { key: 'confirmed', label: 'Dikonfirmasi', icon: PackageCheck },
    { key: 'processing', label: 'Dipanggang', icon: ChefHat },
    { key: 'ready', label: 'Siap Antar/Ambil', icon: Truck },
    { key: 'completed', label: 'Selesai', icon: CheckCircle2 },
  ];

  const getStatusIndex = (status: OrderStatus) => {
    return stages.findIndex(s => s.key === status);
  };

  const isCancelled = order?.order_status === 'cancelled';
  const currentIndex = order ? getStatusIndex(order.order_status) : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-28">
      
      {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#C58B4E] block mb-1">
          Layanan Pelanggan
        </span>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-[#3B2118]">
          Lacak Status Pesanan
        </h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-1">
          Ketahui posisi dan proses pembuatan martabak brownies Anda secara realtime.
        </p>
      </div>

      {/* Tracking Form Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm mb-10">
        <form onSubmit={handleTrack} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-5">
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Nomor Pesanan *
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: MB-20261126-1234"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value.toUpperCase())}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none uppercase font-semibold"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Nomor WhatsApp Pemesan *
            </label>
            <input
              type="tel"
              required
              placeholder="08123456789"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
            />
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#6B3E2E] hover:bg-[#C58B4E] text-white py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span>Lacak Sekarang</span>
            </button>
          </div>
        </form>
      </div>

      {errorMessage && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl flex items-center gap-3 text-sm mb-8">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Result Card */}
      {order && (
        <div className="bg-white rounded-3xl border border-stone-200 shadow-lg overflow-hidden space-y-8 p-6 sm:p-10 animate-fade-in">
          
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <div>
              <span className="text-xs text-stone-400 font-semibold block uppercase">Pesanan Ditemukan</span>
              <h2 className="font-display font-black text-2xl text-[#3B2118]">
                {order.order_number}
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Waktu Pesan: {formatDate(order.created_at)}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                isCancelled
                  ? 'bg-rose-100 text-rose-700'
                  : order.order_status === 'completed'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {isCancelled ? 'Pesanan Dibatalkan' : `Status: ${order.order_status.toUpperCase()}`}
              </span>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          {!isCancelled ? (
            <div className="py-4">
              <div className="grid grid-cols-5 gap-2 relative">
                {stages.map((stage, idx) => {
                  const isDone = currentIndex >= idx;
                  const isCurrent = currentIndex === idx;
                  const Icon = stage.icon;

                  return (
                    <div key={stage.key} className="flex flex-col items-center text-center space-y-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isDone
                          ? 'bg-[#6B3E2E] text-white shadow-md'
                          : 'bg-stone-100 text-stone-400'
                      } ${isCurrent ? 'ring-4 ring-[#C58B4E]/40' : ''}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className={`text-[11px] sm:text-xs font-semibold ${
                        isDone ? 'text-[#3B2118]' : 'text-stone-400'
                      }`}>
                        {stage.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl text-center text-sm font-semibold flex items-center justify-center gap-2">
              <XCircle className="w-5 h-5" />
              <span>Pesanan ini telah dibatalkan oleh pihak toko atau pelanggan.</span>
            </div>
          )}

          {/* Order Details & Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-stone-50 p-6 rounded-2xl border border-stone-200 text-xs sm:text-sm">
            <div>
              <p className="font-bold text-[#3B2118] mb-1">Informasi Penerima:</p>
              <p className="text-stone-600">Nama: <strong>{order.customer_name}</strong></p>
              <p className="text-stone-600">WhatsApp: <strong>{order.customer_whatsapp}</strong></p>
              <p className="text-stone-600">Opsi Pengiriman: <strong>{order.delivery_type === 'delivery' ? 'Kurir Antar' : 'Ambil di Gerai (Pickup)'}</strong></p>
              {order.delivery_address && (
                <p className="text-stone-600 mt-1">Alamat: {order.delivery_address}</p>
              )}
            </div>

            <div>
              <p className="font-bold text-[#3B2118] mb-1">Rincian Pembayaran:</p>
              <p className="text-stone-600">Metode: <strong>{order.payment_method}</strong></p>
              <p className="text-stone-600">Status Pembayaran: <strong className="uppercase">{order.payment_status}</strong></p>
              <p className="text-stone-600">Total Tagihan: <strong className="text-base text-[#6B3E2E]">{formatIDR(order.total_amount)}</strong></p>
            </div>
          </div>

          {/* Ordered Products Snapshots */}
          {order.items && order.items.length > 0 && (
            <div>
              <h3 className="font-display font-bold text-base text-[#3B2118] mb-3">
                Daftar Menu yang Dipesan:
              </h3>
              <div className="divide-y divide-stone-100 border border-stone-200 rounded-2xl overflow-hidden">
                {order.items.map((item, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between text-xs sm:text-sm bg-white">
                    <div>
                      <p className="font-bold text-[#3B2118]">{item.product_name} x{item.quantity}</p>
                      {item.toppings && item.toppings.length > 0 && (
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          Topping: {item.toppings.map(t => t.name).join(', ')}
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-[#3B2118]">{formatIDR(item.item_total)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WhatsApp Helper link */}
          <div className="pt-2 text-center">
            <a
              href={`https://wa.me/${storeWA}?text=Halo%20Admin%20Martabak%20Brownies,%20saya%20ingin%20menanyakan%20status%20pesanan%20nomor%20${order.order_number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#6B3E2E] hover:underline"
            >
              Ada pertanyaan? Hubungi Customer Service via WhatsApp →
            </a>
          </div>

        </div>
      )}

    </div>
  );
};
