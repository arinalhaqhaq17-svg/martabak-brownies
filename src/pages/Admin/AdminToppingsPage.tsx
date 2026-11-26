import React, { useEffect, useState } from 'react';
import { getToppings, saveTopping, deleteTopping } from '@/services/api';
import { Topping } from '@/types';
import { formatIDR } from '@/lib/utils';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export const AdminToppingsPage: React.FC = () => {
  const [toppings, setToppings] = useState<Topping[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTop, setEditingTop] = useState<Partial<Topping> | null>(null);

  const loadData = () => {
    getToppings().then(setToppings);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpen = (top?: Topping) => {
    if (top) {
      setEditingTop({ ...top });
    } else {
      setEditingTop({
        name: '',
        price: 5000,
        is_available: true,
      });
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTop || !editingTop.name) return;
    await saveTopping(editingTop);
    setModalOpen(false);
    setEditingTop(null);
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Hapus topping ini?')) {
      await deleteTopping(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Kelola Varian Topping
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Daftar opsi topping ekstra yang dapat dipilih pelanggan saat pemesanan.
          </p>
        </div>

        <button
          onClick={() => handleOpen()}
          className="bg-[#6B3E2E] hover:bg-[#3B2118] text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Topping</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px] font-bold">
            <tr>
              <th className="p-4">Nama Topping</th>
              <th className="p-4">Tambahan Harga</th>
              <th className="p-4">Status Ketersediaan</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {toppings.map(t => (
              <tr key={t.id} className="hover:bg-stone-50">
                <td className="p-4 font-bold text-[#3B2118]">{t.name}</td>
                <td className="p-4 font-bold text-[#6B3E2E]">+{formatIDR(t.price)}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${t.is_available ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-600'}`}>
                    {t.is_available ? 'Tersedia' : 'Habis'}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button onClick={() => handleOpen(t)} className="p-1.5 rounded-lg bg-stone-100 hover:bg-[#6B3E2E] hover:text-white">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && editingTop && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h2 className="font-display font-black text-xl text-[#3B2118]">
              {editingTop.id ? 'Edit Topping' : 'Tambah Topping Baru'}
            </h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Nama Topping *</label>
                <input
                  type="text"
                  required
                  value={editingTop.name || ''}
                  onChange={(e) => setEditingTop({ ...editingTop, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Harga (IDR) *</label>
                <input
                  type="number"
                  required
                  min={0}
                  value={editingTop.price ?? 0}
                  onChange={(e) => setEditingTop({ ...editingTop, price: parseInt(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="availTop"
                  checked={editingTop.is_available ?? true}
                  onChange={(e) => setEditingTop({ ...editingTop, is_available: e.target.checked })}
                  className="accent-[#C58B4E]"
                />
                <label htmlFor="availTop" className="text-xs font-semibold text-stone-700 cursor-pointer">
                  Topping Tersedia (Stok Ready)
                </label>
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
