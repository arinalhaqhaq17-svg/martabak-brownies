import React, { useEffect, useState } from 'react';
import { getCategories, saveCategory, deleteCategory } from '@/services/api';
import { Category } from '@/types';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export const AdminCategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Partial<Category> | null>(null);

  const loadData = () => {
    getCategories().then(setCategories);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpen = (cat?: Category) => {
    if (cat) {
      setEditingCat({ ...cat });
    } else {
      setEditingCat({
        name: '',
        slug: '',
        description: '',
        is_active: true,
      });
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCat || !editingCat.name) return;
    const slug = editingCat.slug || editingCat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    await saveCategory({ ...editingCat, slug });
    setModalOpen(false);
    setEditingCat(null);
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Hapus kategori ini?')) {
      await deleteCategory(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Kelola Kategori Menu
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Atur pengelompokan menu martabak brownies untuk memudahkan pelanggan.
          </p>
        </div>

        <button
          onClick={() => handleOpen()}
          className="bg-[#6B3E2E] hover:bg-[#3B2118] text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kategori</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px] font-bold">
            <tr>
              <th className="p-4">Nama Kategori</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Deskripsi</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {categories.map(c => (
              <tr key={c.id} className="hover:bg-stone-50">
                <td className="p-4 font-bold text-[#3B2118]">{c.name}</td>
                <td className="p-4 text-stone-400 font-mono text-xs">{c.slug}</td>
                <td className="p-4 text-stone-600">{c.description || '-'}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${c.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-600'}`}>
                    {c.is_active ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button onClick={() => handleOpen(c)} className="p-1.5 rounded-lg bg-stone-100 hover:bg-[#6B3E2E] hover:text-white">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(c.id)} className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && editingCat && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h2 className="font-display font-black text-xl text-[#3B2118]">
              {editingCat.id ? 'Edit Kategori' : 'Tambah Kategori'}
            </h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Nama Kategori *</label>
                <input
                  type="text"
                  required
                  value={editingCat.name || ''}
                  onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={2}
                  value={editingCat.description || ''}
                  onChange={(e) => setEditingCat({ ...editingCat, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-3 border-t">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded-xl text-xs font-semibold">Batal</button>
                <button type="submit" className="px-5 py-2 bg-[#6B3E2E] text-white rounded-xl text-xs font-bold">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
