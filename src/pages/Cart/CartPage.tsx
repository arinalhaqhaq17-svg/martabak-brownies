import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { formatIDR } from '@/lib/utils';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ArrowLeft } from 'lucide-react';

export const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, subtotal, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-[#FFF5E8] rounded-full flex items-center justify-center mx-auto mb-6 text-[#C58B4E]">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="font-display font-bold text-2xl text-[#3B2118]">Keranjang Anda Kosong</h2>
        <p className="text-stone-500 text-sm mt-2 mb-8 leading-relaxed">
          Belum ada martabak brownies lezat yang Anda tambahkan. Yuk intip varian menu istimewa kami!
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-[#6B3E2E] hover:bg-[#C58B4E] text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-md"
        >
          <span>Pilih Menu Sekarang</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
      
      {/* Title & Clear Cart */}
      <div className="flex items-center justify-between pb-6 border-b border-stone-200 mb-8">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Keranjang Pesanan ({totalItems} Item)
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Periksa kembali varian rasa, topping, dan jumlah pesanan Anda.
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:underline flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Kosongkan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Cart Item Cards */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => {
            const toppingsSum = item.selectedToppings.reduce((sum, t) => sum + t.price, 0);
            const unitPrice = item.price + toppingsSum;
            const lineTotal = unitPrice * item.quantity;

            return (
              <div
                key={item.cartItemId}
                className="bg-white p-4 sm:p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
              >
                {/* Product Thumbnail & Details */}
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                    <img
                      src={item.imageUrl || 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80'}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-base text-[#3B2118]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Dasar: {formatIDR(item.price)}
                    </p>

                    {item.selectedToppings.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {item.selectedToppings.map(t => (
                          <span
                            key={t.id}
                            className="bg-[#FFF5E8] text-[#6B3E2E] text-[11px] font-semibold px-2 py-0.5 rounded-md border border-[#C58B4E]/30"
                          >
                            +{t.name} ({formatIDR(t.price)})
                          </span>
                        ))}
                      </div>
                    )}

                    {item.notes && (
                      <p className="text-xs italic text-stone-500 mt-1.5 bg-stone-50 px-2 py-1 rounded">
                        "Catatan: {item.notes}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Counter & Subtotal Action */}
                <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                  <div className="flex items-center gap-2 bg-stone-100 p-1 rounded-xl">
                    <button
                      onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                      className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-200 shadow-xs transition-colors"
                      aria-label="Kurangi jumlah"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-xs sm:text-sm px-2 text-[#3B2118]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                      className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-200 shadow-xs transition-colors"
                      aria-label="Tambah jumlah"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="font-display font-black text-base text-[#3B2118] block">
                      {formatIDR(lineTotal)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="text-xs text-rose-500 hover:text-rose-700 hover:underline inline-block mt-0.5"
                    >
                      Hapus
                    </button>
                  </div>
                </div>

              </div>
            );
          })}

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#6B3E2E] hover:text-[#C58B4E] transition-colors pt-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Tambah Menu Lainnya
          </Link>
        </div>

        {/* Order Summary Box */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          <h2 className="font-display font-bold text-lg text-[#3B2118] pb-3 border-b border-stone-100">
            Ringkasan Biaya
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal Produk ({totalItems} item)</span>
              <span className="font-bold text-[#3B2118]">{formatIDR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Ongkos Kirim</span>
              <span className="text-stone-400 text-xs">Dihitung di checkout</span>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-400 uppercase font-semibold block">Total Sementara</span>
              <span className="font-display font-black text-2xl text-[#6B3E2E]">
                {formatIDR(subtotal)}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-[#6B3E2E] hover:bg-[#C58B4E] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <span>Lanjut ke Pembayaran</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-stone-400 text-center leading-normal">
            🛡️ Pesanan Anda diproses dengan validasi keamanan harga dan ketersediaan stok server.
          </p>
        </div>

      </div>

    </div>
  );
};
