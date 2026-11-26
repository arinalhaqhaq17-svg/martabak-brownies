import React, { useEffect, useState } from 'react';
import { getProducts, getCategories, saveProduct, deleteProduct } from '@/services/api';
import { Product, Category } from '@/types';
import { formatIDR } from '@/lib/utils';
import { Plus, Edit2, Trash2, Check, X, Search, Image as ImageIcon } from 'lucide-react';

export const AdminProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const loadData = () => {
    Promise.all([getProducts(), getCategories()]).then(([prods, cats]) => {
      setProducts(prods);
      setCategories(cats);
      setLoading(false);
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenModal = (prod?: Product) => {
    if (prod) {
      setEditingProduct({ ...prod });
    } else {
      setEditingProduct({
        name: '',
        description: '',
        price: 45000,
        stock: 50,
        category_id: categories[0]?.id || '',
        is_available: true,
        is_featured: false,
        image_url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
      });
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name) return;

    await saveProduct(editingProduct);
    setModalOpen(false);
    setEditingProduct(null);
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus menu ini?')) {
      await deleteProduct(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Kelola Menu & Produk
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Tambah, edit harga, kontrol stok harian, dan upload foto menu martabak brownies.
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="bg-[#6B3E2E] hover:bg-[#3B2118] text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Menu Baru</span>
        </button>
      </div>

      {/* Product List Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px] font-bold">
              <tr>
                <th className="p-4">Foto</th>
                <th className="p-4">Nama Menu</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Harga Satuan</th>
                <th className="p-4">Stok</th>
                <th className="p-4">Tersedia</th>
                <th className="p-4">Favorit</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map(prod => (
                <tr key={prod.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4">
                    <img
                      src={prod.image_url}
                      alt={prod.name}
                      className="w-12 h-12 rounded-xl object-cover bg-stone-100"
                    />
                  </td>
                  <td className="p-4 font-bold text-[#3B2118]">
                    {prod.name}
                  </td>
                  <td className="p-4 text-stone-500">
                    {categories.find(c => c.id === prod.category_id)?.name || 'Umum'}
                  </td>
                  <td className="p-4 font-bold text-[#6B3E2E]">
                    {formatIDR(prod.price)}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      prod.stock < 10 ? 'bg-rose-100 text-rose-700' : 'bg-stone-100 text-stone-700'
                    }`}>
                      {prod.stock}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      prod.is_available ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-600'
                    }`}>
                      {prod.is_available ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="p-4">
                    {prod.is_featured ? <span className="text-amber-500 font-bold">⭐ Ya</span> : <span className="text-stone-300">-</span>}
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleOpenModal(prod)}
                        className="p-1.5 rounded-lg bg-stone-100 hover:bg-[#6B3E2E] hover:text-white transition-colors"
                        title="Edit Menu"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(prod.id)}
                        className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors"
                        title="Hapus Menu"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD Form */}
      {modalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="font-display font-black text-xl text-[#3B2118]">
              {editingProduct.id ? 'Edit Menu Produk' : 'Tambah Menu Produk Baru'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Nama Menu *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Kategori</label>
                <select
                  value={editingProduct.category_id || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, category_id: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none bg-white"
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Harga (IDR) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={editingProduct.price ?? 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseInt(e.target.value) || 0 })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Stok Harian *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={editingProduct.stock ?? 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) || 0 })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">URL Foto Produk</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={editingProduct.image_url || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image_url: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Deskripsi Menu</label>
                <textarea
                  rows={3}
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={editingProduct.is_available ?? true}
                    onChange={(e) => setEditingProduct({ ...editingProduct, is_available: e.target.checked })}
                    className="accent-[#C58B4E]"
                  />
                  <span>Tersedia untuk Dipesan</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={editingProduct.is_featured ?? false}
                    onChange={(e) => setEditingProduct({ ...editingProduct, is_featured: e.target.checked })}
                    className="accent-[#C58B4E]"
                  />
                  <span>Tampilkan di Beranda (Favorit)</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold text-stone-600 hover:bg-stone-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#6B3E2E] hover:bg-[#3B2118] text-white text-xs font-bold transition-all shadow-md"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
