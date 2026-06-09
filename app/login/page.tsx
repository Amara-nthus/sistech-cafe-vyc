"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      alert(`Mencoba login dengan Email: ${email}`);
    } else {
      alert(`Mencoba mendaftar dengan Nama: ${name}, Email: ${email}`);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-slate-50 text-slate-950">
      
      <nav className="w-full bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/">
            <span className="text-xl tracking-wide font-bold text-[#FE75B0] cursor-pointer">
              SISTECH CAFE
            </span>
          </Link>
          <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-[#FE75B0] transition">
            ← Kembali ke Beranda
          </Link>
        </div>
      </nav>

      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 h-72 w-72 bg-[#FE75B0]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 h-96 w-96 bg-pink-300/10 rounded-full blur-3xl pointer-events-none" />

      <main className="flex-1 flex items-center justify-center px-6 py-12 relative z-10">
        <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-pink-100/30 transition-all duration-300">
          
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {isLogin ? "Selamat Datang Kembali! 🌸" : "Buat Akun Baru ✨"}
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              {isLogin 
                ? "Silakan masuk untuk menikmati kopi favoritmu." 
                : "Daftar sekarang dan dapatkan promo gratis macaron!"}
            </p>
          </div>

          {/* FORM INPUT */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            {!isLogin && (
              <div className="flex flex-col gap-1.5 animate-fade-in">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Nama Lengkap</label>
                <input 
                  type="text" 
                  placeholder="Masukkan nama kamu" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#FE75B0] focus:ring-2 focus:ring-[#FE75B0]/10 transition"
                />
              </div>
            )}

            {/* Input Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Alamat Email</label>
              <input 
                type="email" 
                placeholder="nama@email.com" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#FE75B0] focus:ring-2 focus:ring-[#FE75B0]/10 transition"
              />
            </div>

            {/* Input Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
                {isLogin && (
                  <a href="#" className="text-xs font-semibold text-[#FE75B0] hover:underline">Lupa Password?</a>
                )}
              </div>
              <input 
                type="password" 
                placeholder="••••••••" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#FE75B0] focus:ring-2 focus:ring-[#FE75B0]/10 transition"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-[#FE75B0] text-white font-semibold text-sm py-3 rounded-xl mt-2 hover:opacity-95 active:scale-[0.99] transition shadow-lg shadow-[#FE75B0]/20"
            >
              {isLogin ? "Masuk ke Akun" : "Daftar Akun"}
            </button>
          </form>

          <div className="text-center mt-6 pt-6 border-t border-slate-100">
            <p className="text-sm text-slate-600">
              {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="font-bold text-[#FE75B0] hover:underline focus:outline-none ml-1"
              >
                {isLogin ? "Daftar di sini" : "Login di sini"}
              </button>
            </p>
          </div>

        </div>
      </main>

      <footer className="w-full py-6 text-center text-xs text-slate-400 bg-white border-t border-slate-100">
        <p>© 2026 Sistech Cafe. Made with Love by Devycha.</p>
      </footer>

    </div>
  );
}