import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductBySlug, getToppings } from '@/services/api';
import { Product, Topping } from '@/types';
import { formatIDR } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { ShoppingBag, ArrowLeft, Check, Plus, Minus, CheckCircle2 } from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [availableToppings, setAvailableToppings] = useState<Topping[]>([]);
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [addedSuccess, setAddedSuccess] = useState(false);

  useEffect(() => {
    if (!slug) return;
    Promise.all([getProductBySlug(slug), getToppings()]).then(([prod, tops]) => {
      setProduct(prod);
      setAvailableToppings(tops.filter(t => t.is_available));
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="h-96 bg-stone-200 rounded-3xl animate-pulse"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <h2 className="font-display font-bold text-2xl text-[#3B2118]">Produk Tidak Ditemukan</h2>
        <p className="text-stone-500 text-sm mt-2 mb-6">Menu yang Anda cari mungkin sudah tidak tersedia atau link salah.</p>
        <Link to="/products" className="bg-[#6B3E2E] text-white px-6 py-3 rounded-xl font-bold text-sm">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const toggleTopping = (topping: Topping) => {
    if (selectedToppings.some(t => t.id === topping.id)) {
      setSelectedToppings(selectedToppings.filter(t => t.id !== topping.id));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const toppingsPrice = selectedToppings.reduce((acc, t) => acc + t.price, 0);
  const unitPrice = product.price + toppingsPrice;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.image_url,
      quantity,
      selectedToppings,
      notes: notes.trim() || undefined,
    });
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      navigate('/cart');
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
      
      {/* Back button */}
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-[#3B2118] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Katalog Menu
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white rounded-3xl border border-stone-200 p-6 sm:p-10 shadow-sm">
        
        {/* Product Visual */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl overflow-hidden aspect-square bg-stone-100 shadow-inner">
            <img
              src={product.image_url || 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-stone-500 bg-stone-50 p-3.5 rounded-xl border border-stone-200">
            <span>Status: <strong className="text-emerald-600 font-bold">{product.is_available ? 'Tersedia' : 'Habis'}</strong></span>
            <span>Sisa Stok: <strong className="text-[#3B2118] font-bold">{product.stock} Loyang</strong></span>
          </div>
        </div>

        {/* Customization Details */}
        <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-[#3B2118] mb-2">
              {product.name}
            </h1>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-4">
              {product.description}
            </p>
            <div className="text-2xl font-black text-[#6B3E2E] pb-4 border-b border-stone-200">
              {formatIDR(product.price)}
            </div>

            {/* Topping Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-display font-bold text-base text-[#3B2118]">
                  Pilih Ekstra Topping (Opsional)
                </span>
                <span className="text-xs text-stone-400">Bisa pilih lebih dari satu</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                {availableToppings.map(topping => {
                  const isSelected = selectedToppings.some(t => t.id === topping.id);
                  return (
                    <button
                      type="button"
                      key={topping.id}
                      onClick={() => toggleTopping(topping)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all ${
                        isSelected
                          ? 'border-[#C58B4E] bg-[#FFF5E8] text-[#3B2118] shadow-xs'
                          : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded flex items-center justify-center border ${isSelected ? 'bg-[#C58B4E] border-[#C58B4E] text-white' : 'border-stone-300'}`}>
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{topping.name}</span>
                      </div>
                      <span className="text-[#C58B4E] font-bold">+{formatIDR(topping.price)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Special Instructions Note */}
            <div className="mt-6">
              <label className="block font-display font-semibold text-sm text-[#3B2118] mb-1.5">
                Catatan Khusus (Opsional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="Contoh: Pisah topping keju, potong 8 bagian, jangan terlalu manis..."
                className="w-full p-3 rounded-xl border border-stone-300 text-xs sm:text-sm focus:border-[#C58B4E] focus:ring-1 focus:ring-[#C58B4E] outline-none"
              />
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="pt-6 border-t border-stone-200 space-y-4">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 bg-stone-100 p-1.5 rounded-xl">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-stone-700 hover:bg-stone-200 font-bold shadow-xs transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-base px-2 text-[#3B2118]">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-stone-700 hover:bg-stone-200 font-bold shadow-xs transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="text-right">
                <span className="text-xs text-stone-400 block font-medium uppercase">Subtotal</span>
                <span className="font-display font-black text-2xl text-[#3B2118]">
                  {formatIDR(totalPrice)}
                </span>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.is_available || product.stock <= 0}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 text-white shadow-lg transition-all ${
                addedSuccess
                  ? 'bg-emerald-600'
                  : 'bg-[#6B3E2E] hover:bg-[#C58B4E]'
              }`}
            >
              {addedSuccess ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Dimasukkan ke Keranjang!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>Tambah ke Keranjang • {formatIDR(totalPrice)}</span>
                </>
              )}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};
