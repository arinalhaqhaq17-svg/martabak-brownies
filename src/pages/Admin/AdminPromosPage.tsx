import React, { useEffect, useState } from 'react';
import { getPromos, savePromo, deletePromo } from '@/services/api';
import { Promo } from '@/types';
import { formatIDR } from '@/lib/utils';
import { Plus, Edit2, Trash2, Tag } from 'lucide-react';

export const AdminPromosPage: React.FC = () => {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Partial<Promo> | null>(null);

  const loadData = () => {
    getPromos().then(setPromos);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpen = (p?: Promo) => {
    if (p) {
      setEditingPromo({ ...p });
    } else {
      setEditingPromo({
        code: '',
        description: '',
        discount_type: 'percentage',
        discount_value: 10,
        min_order_amount: 50000,
        max_discount_amount: 15000,
        is_active: true,
      });
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPromo || !editingPromo.code) return;
    await savePromo({
      ...editingPromo,
      code: editingPromo.code.toUpperCase().trim(),
    });
    setModalOpen(false);
    setEditingPromo(null);
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Hapus promo ini?')) {
      await deletePromo(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Kelola Promo & Kupon Diskon
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Buat voucher potongan harga persen atau nominal rupiah untuk menarik pesanan pelanggan.
          </p>
        </div>

        <button
          onClick={() => handleOpen()}
          className="bg-[#6B3E2E] hover:bg-[#3B2118] text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kode Promo</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px] font-bold">
            <tr>
              <th className="p-4">Kode Kupon</th>
              <th className="p-4">Bentuk Diskon</th>
              <th className="p-4">Min. Belanja</th>
              <th className="p-4">Maks. Potongan</th>
              <th className="p-4">Dipakai</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {promos.map(p => (
              <tr key={p.id} className="hover:bg-stone-50">
                <td className="p-4 font-mono font-black text-[#6B3E2E] text-base">{p.code}</td>
                <td className="p-4">
                  {p.discount_type === 'percentage' ? (
                    <span className="font-bold text-emerald-600">{p.discount_value}% Diskon</span>
                  ) : (
                    <span className="font-bold text-emerald-600">Potongan {formatIDR(p.discount_value)}</span>
                  )}
                </td>
                <td className="p-4 text-stone-600">{formatIDR(p.min_order_amount)}</td>
                <td className="p-4 text-stone-500">{p.max_discount_amount ? formatIDR(p.max_discount_amount) : '-'}</td>
                <td className="p-4 font-semibold text-stone-700">{p.times_used}x</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${p.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-600'}`}>
                    {p.is_active ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button onClick={() => handleOpen(p)} className="p-1.5 rounded-lg bg-stone-100 hover:bg-[#6B3E2E] hover:text-white">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && editingPromo && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h2 className="font-display font-black text-xl text-[#3B2118]">
              {editingPromo.id ? 'Edit Kode Promo' : 'Buat Promo Baru'}
            </h2>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Kode Promo *</label>
                <input
                  type="text"
                  required
                  placeholder="DISKONHEMAT"
                  value={editingPromo.code || ''}
                  onChange={(e) => setEditingPromo({ ...editingPromo, code: e.target.value.toUpperCase() })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm uppercase font-mono font-bold focus:border-[#C58B4E] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Tipe Diskon</label>
                  <select
                    value={editingPromo.discount_type || 'percentage'}
                    onChange={(e) => setEditingPromo({ ...editingPromo, discount_type: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-sm bg-white"
                  >
                    <option value="percentage">Persentase (%)</option>
                    <option value="fixed">Nominal Tetap (Rp)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Nilai Diskon *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={editingPromo.discount_value ?? 0}
                    onChange={(e) => setEditingPromo({ ...editingPromo, discount_value: parseInt(e.target.value) || 0 })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Min. Belanja (Rp)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingPromo.min_order_amount ?? 0}
                    onChange={(e) => setEditingPromo({ ...editingPromo, min_order_amount: parseInt(e.target.value) || 0 })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Maks. Potongan (Rp)</label>
                  <input
                    type="number"
                    min={0}
                    placeholder="Opsional"
                    value={editingPromo.max_discount_amount || ''}
                    onChange={(e) => setEditingPromo({ ...editingPromo, max_discount_amount: e.target.value ? parseInt(e.target.value) : undefined })}
                    className="w-full p-2.5 rounded-xl border border-stone-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Deskripsi Promo</label>
                <input
                  type="text"
                  placeholder="Promo spesial weekend..."
                  value={editingPromo.description || ''}
                  onChange={(e) => setEditingPromo({ ...editingPromo, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-sm"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="promoActive"
                  checked={editingPromo.is_active ?? true}
                  onChange={(e) => setEditingPromo({ ...editingPromo, is_active: e.target.checked })}
                  className="accent-[#C58B4E]"
                />
                <label htmlFor="promoActive" className="text-xs font-semibold text-stone-700">Promo Aktif & Bisa Digunakan</label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded-xl text-xs font-semibold">Batal</button>
                <button type="submit" className="px-5 py-2 bg-[#6B3E2E] text-white rounded-xl text-xs font-bold">Simpan Promo</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
