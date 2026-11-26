import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Clock, Award, ChevronRight, CheckCircle2 } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { getProducts } from '@/services/api';
import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';

export const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    getProducts().then(products => {
      setFeaturedProducts(products.filter(p => p.is_featured).slice(0, 4));
      setLoading(false);
    });
  }, []);

  const handleQuickAdd = (product: Product) => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.image_url,
      quantity: 1,
      selectedToppings: [],
    });
    setNotification(`Berhasil menambahkan "${product.name}" ke keranjang!`);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#3B2118] text-white px-5 py-3 rounded-2xl shadow-2xl border border-[#C58B4E] flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{notification}</span>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#3B2118] via-[#48281D] to-[#3B2118] text-white pt-12 pb-20 sm:pt-20 sm:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFF5E8_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#6B3E2E]/80 border border-[#C58B4E]/40 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#FFF5E8]">
              <Sparkles className="w-4 h-4 text-[#C58B4E]" />
              <span>Sensasi Martabak Brownies Pertama di Banda Aceh</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
              Lembut di Dalam, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C58B4E] to-[#FFF5E8]">
                Manis di Setiap Gigitan.
              </span>
            </h1>

            <p className="text-stone-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Nikmati kenikmatan dark chocolate murni berpadu adonan empuk lembut khas martabak manis. Dilapisi topping melimpah, lumer, dan disajikan hangat langsung ke pintu Anda.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/products"
                className="w-full sm:w-auto bg-[#C58B4E] hover:bg-[#a67139] text-white font-bold px-8 py-4 rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group text-base"
              >
                <span>Pesan Sekarang</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/tracking"
                className="w-full sm:w-auto bg-[#6B3E2E]/70 hover:bg-[#6B3E2E] text-stone-200 hover:text-white font-semibold px-6 py-4 rounded-2xl border border-stone-600 transition-all text-base text-center"
              >
                Lacak Pesanan
              </Link>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-[#6B3E2E]/80 text-center lg:text-left">
              <div>
                <p className="font-display font-bold text-2xl text-[#C58B4E]">100%</p>
                <p className="text-xs text-stone-300 mt-0.5">Bahan Premium Halal</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-[#C58B4E]">4.9 / 5.0</p>
                <p className="text-xs text-stone-300 mt-0.5">Rating Pelanggan</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-[#C58B4E]">Fresh</p>
                <p className="text-xs text-stone-300 mt-0.5">Dipanggang Dadakan</p>
              </div>
            </div>
          </div>

          {/* Hero Visual Image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#C58B4E] to-[#6B3E2E] rounded-3xl blur-xl opacity-60"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C58B4E]/40 aspect-[4/3] sm:aspect-square bg-[#3B2118]">
                <img
                  src="/images/martabak-brownies-asli.jpg"
                  alt="Martabak Brownies Spesial Banda Aceh"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-[#3B2118]/85 backdrop-blur-md p-4 rounded-2xl border border-[#C58B4E]/30 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#C58B4E] font-semibold uppercase">Signature Item</p>
                      <p className="font-display font-bold text-base">Martabak Brownies Spesial</p>
                    </div>
                    <span className="font-bold text-[#FFF5E8] bg-[#6B3E2E] px-3 py-1 rounded-xl text-sm">
                      Rp 45.000
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C58B4E] block mb-1">
              Paling Digemari
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B2118]">
              Menu Unggulan Kami
            </h2>
          </div>
          <Link
            to="/products"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-[#6B3E2E] hover:text-[#C58B4E] transition-colors"
          >
            Lihat Semua Pilihan Menu <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="h-80 bg-stone-200 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </div>
        )}
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#FFF5E8]/60 border-y border-[#6B3E2E]/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C58B4E] block mb-1">
              Keunggulan Kualitas
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B2118]">
              Mengapa Martabak Brownies?
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2">
              Kami menyajikan cita rasa martabak modern dengan standar bahan bakery internasional terbaik di Banda Aceh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-[#6B3E2E]/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF5E8] flex items-center justify-center text-[#C58B4E] mb-6">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#3B2118] mb-2">Cokelat Premium Belgia</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Adonan diracik dengan cokelat compound dan bubuk kakao murni berkualitas tinggi, menciptakan aroma pekat tanpa rasa manis berlebih.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-[#6B3E2E]/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF5E8] flex items-center justify-center text-[#C58B4E] mb-6">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#3B2118] mb-2">Panggang Dadakan (Made-to-Order)</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Pesanan baru kami panggang saat Anda checkout. Dijamin Anda selalu menerima martabak brownies dalam kondisi hangat dan lembut.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-[#6B3E2E]/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF5E8] flex items-center justify-center text-[#C58B4E] mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#3B2118] mb-2">100% Halal & Higienis</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Seluruh bahan dasar mentega wisman, keju, topping selai, dan kemasan food-grade kami jamin halal serta diproses higienis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Order Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C58B4E] block mb-1">
            Kemudahan Bertransaksi
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#3B2118]">
            Cara Pemesanan Online
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Pilih Menu & Topping', desc: 'Jelajahi aneka martabak brownies dan tambahkan ekstra topping sesukamu.' },
            { step: '02', title: 'Isi Data Pengiriman', desc: 'Masukkan alamat di Banda Aceh atau tentukan jadwal ambil langsung (pickup).' },
            { step: '03', title: 'Pilih Metode Bayar', desc: 'Tersedia Transfer BCA, BSI Aceh, QRIS instan, maupun Bayar di Tempat (COD).' },
            { step: '04', title: 'Konfirmasi WhatsApp', desc: 'Dapatkan nomor order resmi dan update status pembuatan pesananmu.' }
          ].map((item, idx) => (
            <div key={idx} className="relative bg-white p-6 rounded-2xl border border-[#6B3E2E]/10 text-center">
              <span className="font-display font-black text-4xl text-[#C58B4E]/30 block mb-2">{item.step}</span>
              <h4 className="font-display font-bold text-lg text-[#3B2118] mb-1">{item.title}</h4>
              <p className="text-stone-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#3B2118] text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C58B4E] block mb-1">
              Kata Mereka
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Apa Kata Penikmat Martabak Brownies?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#6B3E2E]/50 border border-[#C58B4E]/30 p-6 rounded-2xl">
              <p className="text-stone-300 text-sm italic mb-4">
                "Tekstur browniesnya benar-benar fudgy dan wangi butter wisman-nya terasa banget. Topping nutella almond-nya melimpah gak pelit!"
              </p>
              <div>
                <p className="font-bold text-[#FFF5E8] text-sm">Cut Nadia Sarah</p>
                <p className="text-xs text-[#C58B4E]">Banda Aceh (Ulee Kareng)</p>
              </div>
            </div>

            <div className="bg-[#6B3E2E]/50 border border-[#C58B4E]/30 p-6 rounded-2xl">
              <p className="text-stone-300 text-sm italic mb-4">
                "Pesan loyang Pizza 8 Rasa buat acara ulang tahun kantor di Batoh, semuanya langsung habis dalam 10 menit. Recommended parah!"
              </p>
              <div>
                <p className="font-bold text-[#FFF5E8] text-sm">Teuku Reza Fahlevi</p>
                <p className="text-xs text-[#C58B4E]">Banda Aceh (Batoh)</p>
              </div>
            </div>

            <div className="bg-[#6B3E2E]/50 border border-[#C58B4E]/30 p-6 rounded-2xl">
              <p className="text-stone-300 text-sm italic mb-4">
                "Kombinasi keju dan cokelat meisesnya juara. Pengirimannya cepat, masih anget pas sampe rumah. Pasti repeat order."
              </p>
              <div>
                <p className="font-bold text-[#FFF5E8] text-sm">Rini Anggraini</p>
                <p className="text-xs text-[#C58B4E]">Banda Aceh (Lampineung)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
