import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { formatIDR } from '@/lib/utils';
import { ShoppingBag, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickAdd?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickAdd }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#6B3E2E]/10 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
      
      {/* Product Image Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={product.image_url || 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.is_featured && (
          <span className="absolute top-3 left-3 bg-[#C58B4E] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            ⭐ Favorit
          </span>
        )}
        {!product.is_available || product.stock <= 0 ? (
          <div className="absolute inset-0 bg-[#3B2118]/70 backdrop-blur-xs flex items-center justify-center">
            <span className="bg-rose-600 text-white font-bold text-xs uppercase px-3 py-1.5 rounded-full tracking-wider">
              Habis Terjual
            </span>
          </div>
        ) : null}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-lg text-[#3B2118] group-hover:text-[#C58B4E] transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-stone-500 text-xs sm:text-sm line-clamp-2 mt-1.5 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-stone-400 block uppercase font-medium">Harga</span>
            <span className="font-extrabold text-[#3B2118] text-base sm:text-lg">
              {formatIDR(product.price)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/products/${product.slug || product.id}`}
              className="p-2.5 rounded-xl border border-[#6B3E2E]/20 text-[#6B3E2E] hover:bg-[#6B3E2E] hover:text-white transition-colors"
              title="Kustomisasi Topping & Detail"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>

            {product.is_available && product.stock > 0 && onQuickAdd && (
              <button
                onClick={() => onQuickAdd(product)}
                className="bg-[#6B3E2E] hover:bg-[#C58B4E] text-white p-2.5 rounded-xl transition-all shadow hover:shadow-md flex items-center gap-1.5 text-xs font-semibold"
                title="Tambah Cepat"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Pesan</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
