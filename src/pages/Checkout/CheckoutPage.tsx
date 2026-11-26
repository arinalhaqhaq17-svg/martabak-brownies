import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { submitCheckout, getStoreSettings, getPromos } from '@/services/api';
import { StoreSettings, Promo } from '@/types';
import { formatIDR } from '@/lib/utils';
import { ShieldCheck, Truck, Store, Tag, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [promos, setPromos] = useState<Promo[]>([]);
  const [loadingInitial, setLoadingInitial] = useState(true);

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // Promo Code State
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<Promo | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Completed Order Result State for Success Screen
  const [completedOrder, setCompletedOrder] = useState<{
    orderNumber: string;
    total: number;
    subtotal: number;
    deliveryFee: number;
    discount: number;
    customerName: string;
    whatsappNumber: string;
    paymentMethod: string;
  } | null>(null);

  useEffect(() => {
    if (cart.length === 0 && !completedOrder) {
      navigate('/cart');
      return;
    }

    Promise.all([getStoreSettings(), getPromos()]).then(([stg, prms]) => {
      setSettings(stg);
      setPromos(prms);
      if (stg.payment_methods.length > 0) {
        setPaymentMethod(stg.payment_methods[0]);
      }
      setLoadingInitial(false);
    });
  }, [cart, navigate, completedOrder]);

  // Handle Promo Verification
  const handleApplyPromo = () => {
    setPromoError(null);
    setPromoSuccess(null);
    const code = promoCodeInput.trim().toUpperCase();
    if (!code) return;

    const promo = promos.find(p => p.code.toUpperCase() === code && p.is_active);
    if (!promo) {
      setPromoError('Kode promo tidak valid atau telah berakhir.');
      setAppliedPromo(null);
      return;
    }

    if (subtotal < promo.min_order_amount) {
      setPromoError(`Minimal belanja untuk promo ini adalah ${formatIDR(promo.min_order_amount)}`);
      setAppliedPromo(null);
      return;
    }

    setAppliedPromo(promo);
    setPromoSuccess(`Promo ${promo.code} berhasil diterapkan!`);
  };

  const calculateDiscount = () => {
    if (!appliedPromo) return 0;
    if (appliedPromo.discount_type === 'percentage') {
      const disc = Math.floor((subtotal * appliedPromo.discount_value) / 100);
      return appliedPromo.max_discount_amount ? Math.min(disc, appliedPromo.max_discount_amount) : disc;
    }
    return appliedPromo.discount_value;
  };

  const deliveryFee = deliveryType === 'delivery' ? (settings?.delivery_fee ?? 10000) : 0;
  const discountAmount = calculateDiscount();
  const finalTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Form Validations
    if (!customerName.trim()) {
      setErrorMessage('Silakan isi Nama Lengkap Anda.');
      return;
    }
    if (!whatsappNumber.trim() || whatsappNumber.replace(/\D/g, '').length < 9) {
      setErrorMessage('Nomor WhatsApp tidak valid (minimal 9 digit).');
      return;
    }
    if (deliveryType === 'delivery' && !deliveryAddress.trim()) {
      setErrorMessage('Silakan isi Alamat Pengiriman lengkap di Banda Aceh.');
      return;
    }

    if (settings && subtotal < settings.min_order_amount) {
      setErrorMessage(`Total pesanan belum memenuhi minimum belanja ${formatIDR(settings.min_order_amount)}`);
      return;
    }

    setIsSubmitting(true);

    try {
      const payloadCartItems = cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        toppingIds: item.selectedToppings.map(t => t.id),
        notes: item.notes,
      }));

      const res = await submitCheckout({
        customerName: customerName.trim(),
        whatsappNumber: whatsappNumber.trim().replace(/^0/, '62'),
        deliveryAddress: deliveryType === 'delivery' ? deliveryAddress.trim() : 'Ambil di Gerai (Pickup)',
        deliveryType,
        scheduledAt: scheduledAt || 'Segera (ASAP)',
        paymentMethod,
        orderNotes: orderNotes.trim(),
        promoCode: appliedPromo ? appliedPromo.code : undefined,
        cartItems: payloadCartItems,
      });

      // Clear Cart from State & LocalStorage
      clearCart();

      // Show Success confirmation screen
      setCompletedOrder({
        orderNumber: res.orderNumber,
        total: res.total,
        subtotal: res.subtotal,
        deliveryFee: res.deliveryFee,
        discount: res.discount,
        customerName: customerName.trim(),
        whatsappNumber: whatsappNumber.trim(),
        paymentMethod,
      });
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal memproses pesanan. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loadingInitial) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#C58B4E] mx-auto mb-4" />
        <p className="text-stone-600 font-medium">Memuat data checkout & kalkulasi...</p>
      </div>
    );
  }

  // ==========================================
  // ORDER SUCCESS STATE SCREEN
  // ==========================================
  if (completedOrder) {
    const storeWA = settings?.whatsapp_number || '6281269001234';
    const waText = encodeURIComponent(
      `Halo Martabak Brownies! Saya ingin konfirmasi pesanan:\n` +
      `Nomor Pesanan: *${completedOrder.orderNumber}*\n` +
      `Nama: *${completedOrder.customerName}*\n` +
      `Total Pembayaran: *${formatIDR(completedOrder.total)}*\n` +
      `Metode Bayar: *${completedOrder.paymentMethod}*\n\n` +
      `Mohon segera diproses ya. Terima kasih!`
    );
    const waUrl = `https://wa.me/${storeWA}?text=${waText}`;

    return (
      <div className="max-w-2xl mx-auto px-4 py-16 pb-28">
        <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 shadow-lg text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
              Pesanan Berhasil Dibuat!
            </h1>
            <p className="text-stone-500 text-sm mt-1">
              Nomor Pesanan Resmi Anda:
            </p>
            <div className="inline-block bg-[#FFF5E8] border border-[#C58B4E] text-[#6B3E2E] font-black text-lg px-4 py-2 rounded-xl mt-2 tracking-wide">
              {completedOrder.orderNumber}
            </div>
          </div>

          {/* Details Snapshot */}
          <div className="bg-stone-50 rounded-2xl p-5 text-left text-xs sm:text-sm space-y-2.5 border border-stone-200">
            <div className="flex justify-between">
              <span className="text-stone-500">Pemesan:</span>
              <span className="font-bold text-[#3B2118]">{completedOrder.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">WhatsApp:</span>
              <span className="font-bold text-[#3B2118]">{completedOrder.whatsappNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Metode Pembayaran:</span>
              <span className="font-bold text-[#3B2118]">{completedOrder.paymentMethod}</span>
            </div>
            <div className="border-t border-stone-200 pt-2 flex justify-between font-bold text-base text-[#6B3E2E]">
              <span>Total Tagihan:</span>
              <span>{formatIDR(completedOrder.total)}</span>
            </div>
          </div>

          {/* Payment Instructions Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800 text-left">
            <p className="font-bold mb-1">Instruksi Pembayaran & Konfirmasi:</p>
            <p>1. Silakan lakukan pembayaran jika memilih transfer / QRIS.</p>
            <p>2. Klik tombol di bawah untuk mengirim konfirmasi langsung ke WhatsApp kasir kami agar pesanan segera masuk oven.</p>
          </div>

          <div className="space-y-3 pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <span>Konfirmasi via WhatsApp Sekarang</span>
            </a>

            <button
              onClick={() => navigate(`/tracking?order=${completedOrder.orderNumber}&wa=${completedOrder.whatsappNumber}`)}
              className="w-full bg-[#6B3E2E] hover:bg-[#3B2118] text-white py-3.5 rounded-2xl font-semibold text-sm transition-all"
            >
              Lihat Progress Status Pesanan
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // CHECKOUT FORM SCREEN
  // ==========================================
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-28">
      
      <div className="mb-8">
        <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
          Formulir Pemesanan & Pembayaran
        </h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
          Lengkapi detail pengiriman untuk area Banda Aceh dan pilih metode pembayaran favorit Anda.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl flex items-center gap-2.5 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Col: Customer & Delivery Details */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Identity Card */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
            <h2 className="font-display font-bold text-base text-[#3B2118] border-b border-stone-100 pb-2">
              1. Informasi Pemesan
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Cut Sarah"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="08123456789"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>
            </div>
          </div>

          {/* Delivery or Pickup Selection */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
            <h2 className="font-display font-bold text-base text-[#3B2118] border-b border-stone-100 pb-2">
              2. Opsi Pengiriman
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setDeliveryType('delivery')}
                className={`p-4 rounded-2xl border text-left flex flex-col gap-1 transition-all ${
                  deliveryType === 'delivery'
                    ? 'border-[#C58B4E] bg-[#FFF5E8] text-[#3B2118] shadow-xs'
                    : 'border-stone-200 text-stone-600 bg-white hover:border-stone-300'
                }`}
              >
                <Truck className="w-5 h-5 text-[#C58B4E]" />
                <span className="font-bold text-sm">Diantar Kurir</span>
                <span className="text-[11px] text-stone-500">Kota Banda Aceh (Rp {settings?.delivery_fee.toLocaleString('id-ID')})</span>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryType('pickup')}
                className={`p-4 rounded-2xl border text-left flex flex-col gap-1 transition-all ${
                  deliveryType === 'pickup'
                    ? 'border-[#C58B4E] bg-[#FFF5E8] text-[#3B2118] shadow-xs'
                    : 'border-stone-200 text-stone-600 bg-white hover:border-stone-300'
                }`}
              >
                <Store className="w-5 h-5 text-[#C58B4E]" />
                <span className="font-bold text-sm">Ambil di Gerai</span>
                <span className="text-[11px] text-stone-500">Gratis Ongkir (Setui)</span>
              </button>
            </div>

            {deliveryType === 'delivery' ? (
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Alamat Lengkap Pengantaran *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Nama jalan, nomor rumah, patokan, gampong/kecamatan di Banda Aceh..."
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>
            ) : (
              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 text-xs text-stone-600">
                📍 <strong>Alamat Toko:</strong> {settings?.store_address || 'Jl. Teuku Umar No. 88, Setui, Banda Aceh'}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Waktu Kirim / Ambil
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Segera / Pukul 19:30 WIB"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Catatan Tambahan untuk Kasir
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Jangan bunyikan bel"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  className="w-full p-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>
            </div>

          </div>

          {/* Payment Method Selection */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
            <h2 className="font-display font-bold text-base text-[#3B2118] border-b border-stone-100 pb-2">
              3. Metode Pembayaran
            </h2>

            <div className="space-y-2">
              {settings?.payment_methods.map(method => (
                <label
                  key={method}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === method
                      ? 'border-[#C58B4E] bg-[#FFF5E8] text-[#3B2118] font-semibold'
                      : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="accent-[#C58B4E]"
                  />
                  <span className="text-sm">{method}</span>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: Price Summary & Promo Code */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Promo Code Box */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-[#3B2118] font-bold text-sm">
              <Tag className="w-4 h-4 text-[#C58B4E]" />
              <span>Gunakan Kode Promo</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Contoh: MANISLEZAT"
                value={promoCodeInput}
                onChange={(e) => setPromoCodeInput(e.target.value.toUpperCase())}
                className="flex-1 p-3 rounded-xl border border-stone-300 text-xs sm:text-sm uppercase tracking-wider outline-none focus:border-[#C58B4E]"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="bg-[#6B3E2E] hover:bg-[#C58B4E] text-white px-4 rounded-xl text-xs font-bold transition-colors"
              >
                Terapkan
              </button>
            </div>

            {promoError && (
              <p className="text-xs text-rose-500 font-medium">{promoError}</p>
            )}
            {promoSuccess && (
              <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {promoSuccess}
              </p>
            )}
          </div>

          {/* Checkout Final Summary */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <h2 className="font-display font-bold text-lg text-[#3B2118] pb-3 border-b border-stone-100">
              Rincian Pembayaran
            </h2>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal Pesanan</span>
                <span className="font-semibold text-[#3B2118]">{formatIDR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Ongkos Kirim</span>
                <span className="font-semibold text-[#3B2118]">
                  {deliveryFee === 0 ? 'Gratis' : formatIDR(deliveryFee)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Diskon Promo ({appliedPromo?.code})</span>
                  <span>-{formatIDR(discountAmount)}</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-400 uppercase font-semibold block">Total Akhir</span>
                <span className="font-display font-black text-2xl text-[#6B3E2E]">
                  {formatIDR(finalTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#6B3E2E] hover:bg-[#C58B4E] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Memproses Pesanan...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Buat Pesanan Sekarang</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-stone-400 text-center leading-normal">
              Dengan mengklik tombol, Anda menyetujui pesanan Anda dibuat dan diteruskan ke kasir Martabak Brownies.
            </p>
          </div>

        </div>

      </form>

    </div>
  );
};
