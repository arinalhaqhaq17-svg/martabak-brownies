import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ShieldCheck, Lock, Mail, AlertCircle, Loader2 } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const { error } = await login(email, password);
    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#3B2118] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
        
        <div className="text-center space-y-3">
          <div className="w-20 h-20 bg-[#FFF5E8] rounded-2xl overflow-hidden p-1 border border-[#C58B4E]/30 mx-auto shadow-md">
            <img
              src="/images/logo-martabak-brownies.jpg"
              alt="Logo Martabak Brownis"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <h1 className="font-display font-black text-2xl text-[#3B2118]">
            Portal Administrator
          </h1>
          <p className="text-stone-500 text-xs">
            Masuk untuk mengelola pesanan, katalog menu, laporan, dan pengaturan toko.
          </p>
        </div>

        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl flex items-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Email Administrator
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="admin@martabakbrownies.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-300 text-sm focus:border-[#C58B4E] outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6B3E2E] hover:bg-[#3B2118] text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>Masuk ke Dashboard</span>
          </button>
        </form>

        <div className="bg-stone-50 border border-stone-200 p-3 rounded-xl text-center text-[11px] text-stone-500">
          💡 Demo Akun: Masukkan email admin apa saja & password <strong className="text-stone-700">admin123</strong> untuk pengetesan instan.
        </div>

      </div>
    </div>
  );
};
