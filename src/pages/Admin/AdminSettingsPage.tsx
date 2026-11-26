import React, { useEffect, useState } from 'react';
import { getStoreSettings, updateStoreSettings } from '@/services/api';
import { StoreSettings } from '@/types';
import { Save, CheckCircle2, Store } from 'lucide-react';

export const AdminSettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [paymentMethodsText, setPaymentMethodsText] = useState('');

  useEffect(() => {
    getStoreSettings().then(s => {
      setSettings(s);
      setPaymentMethodsText(s.payment_methods.join('\n'));
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setSaving(true);
    const methods = paymentMethodsText
      .split('\n')
      .map(m => m.trim())
      .filter(m => m.length > 0);

    const updated = await updateStoreSettings({
      ...settings,
      payment_methods: methods,
    });
    setSettings(updated);
    setSaving(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  if (!settings) return null;

  return (
    <div className="space-y-6 max-w-4xl">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Pengaturan Gerai & Toko
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Konfigurasi identitas gerai, jam buka-tutup, ongkos kirim, dan nomor CS WhatsApp.
          </p>
        </div>

        {savedSuccess && (
          <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Pengaturan Berhasil Disimpan!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
        
        {/* Store Open Switch */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between">
          <div>
            <p className="font-bold text-sm text-[#3B2118]">Status Operasional Toko</p>
            <p className="text-xs text-stone-600 mt-0.5">
              Jika ditutup, pelanggan tidak akan bisa menyelesaikan proses checkout di website.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.is_store_open}
              onChange={(e) => setSettings({ ...settings, is_store_open: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
          </label>
        </div>

        {/* Identity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Nama Brand / Usaha</label>
            <input
              type="text"
              required
              value={settings.store_name}
              onChange={(e) => setSettings({ ...settings, store_name: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Nomor WhatsApp CS (Konfirmasi Pesanan)</label>
            <input
              type="text"
              required
              placeholder="6281269001234"
              value={settings.whatsapp_number}
              onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">Tagline Usaha</label>
          <input
            type="text"
            value={settings.tagline}
            onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
            className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Alamat Outlet / Gerai Fisik</label>
            <input
              type="text"
              value={settings.store_address}
              onChange={(e) => setSettings({ ...settings, store_address: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Jam Operasional</label>
            <input
              type="text"
              value={settings.opening_hours}
              onChange={(e) => setSettings({ ...settings, opening_hours: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Tarif Ongkos Kirim (Banda Aceh) (Rp)</label>
            <input
              type="number"
              min={0}
              value={settings.delivery_fee}
              onChange={(e) => setSettings({ ...settings, delivery_fee: parseInt(e.target.value) || 0 })}
              className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Minimal Nilai Belanja (Rp)</label>
            <input
              type="number"
              min={0}
              value={settings.min_order_amount}
              onChange={(e) => setSettings({ ...settings, min_order_amount: parseInt(e.target.value) || 0 })}
              className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
            />
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">
            Daftar Metode Pembayaran (1 Baris = 1 Opsi)
          </label>
          <textarea
            rows={4}
            value={paymentMethodsText}
            onChange={(e) => setPaymentMethodsText(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none font-mono text-xs"
          />
        </div>

        <div className="pt-4 border-t border-stone-200 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#6B3E2E] hover:bg-[#3B2118] text-white px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-md transition-all"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};
