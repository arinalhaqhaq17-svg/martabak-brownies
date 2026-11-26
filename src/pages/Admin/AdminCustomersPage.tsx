import React, { useEffect, useState } from 'react';
import { getCustomers, saveCustomer } from '@/services/api';
import { Customer } from '@/types';
import { formatIDR, formatDate } from '@/lib/utils';
import { Search, MessageSquare, Archive, Eye } from 'lucide-react';

export const AdminCustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCust, setSelectedCust] = useState<Customer | null>(null);

  const loadData = () => {
    getCustomers().then(setCustomers);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleArchive = async (cust: Customer) => {
    await saveCustomer({ ...cust, is_archived: !cust.is_archived });
    loadData();
  };

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.whatsapp_number.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-[#3B2118]">
            Database & Riwayat Pelanggan
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Daftar pelanggan Martabak Brownies, total transaksi belanja, dan direktori kontak.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama atau WhatsApp..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm outline-none focus:border-[#C58B4E] bg-white"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase text-[10px] font-bold">
            <tr>
              <th className="p-4">Nama Pelanggan</th>
              <th className="p-4">WhatsApp</th>
              <th className="p-4">Alamat Terakhir</th>
              <th className="p-4">Total Order</th>
              <th className="p-4">Total Belanja</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-stone-400">
                  Belum ada data pelanggan yang tersimpan.
                </td>
              </tr>
            ) : (
              filtered.map(cust => (
                <tr key={cust.id} className="hover:bg-stone-50">
                  <td className="p-4 font-bold text-[#3B2118]">{cust.name}</td>
                  <td className="p-4 text-stone-600">
                    <a
                      href={`https://wa.me/${cust.whatsapp_number.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:underline flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{cust.whatsapp_number}</span>
                    </a>
                  </td>
                  <td className="p-4 text-stone-500 max-w-xs truncate">{cust.default_address || '-'}</td>
                  <td className="p-4 font-bold text-stone-700">{cust.total_orders}x</td>
                  <td className="p-4 font-black text-[#6B3E2E]">{formatIDR(cust.total_spent)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      cust.is_archived ? 'bg-stone-200 text-stone-600' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {cust.is_archived ? 'Arsip' : 'Aktif'}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleToggleArchive(cust)}
                      className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600"
                      title={cust.is_archived ? 'Aktifkan Kembali' : 'Arsipkan Pelanggan'}
                    >
                      <Archive className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};
