"use client";

import { useState, useTransition, useEffect } from 'react';
import { login, checkSession } from './actions';
import { Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isPending, startTransition] = useTransition();
  const [isChecking, setIsChecking] = useState(true);
  const router = useRouter();

  // Session & LocalStorage check
  useEffect(() => {
    async function init() {
      // 1. Önce sunucu tarafı oturumuna bak
      const session = await checkSession();
      if (session.authenticated) {
        router.push('/panel');
        return;
      }

      // 2. Eğer sunucu oturumu yoksa ama localStorage'da şifre varsa (Kullanıcının isteği üzerine)
      // Opsiyonel: Otomatik giriş denemesi yapılabilir ama güvenlik için sadece formu doldurabiliriz.
      // Şimdilik sadece yükleniyor durumunu kapatalım.
      setIsChecking(false);
    }
    init();
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    startTransition(async () => {
      const res = (await login(password)) as any;
      if (res?.reset) {
        setError(""); // Clear error
        setSuccess(res.message);
        setPassword(""); // Clear password field
        localStorage.removeItem('remembered_auth');
      } else if (res?.error) {
        setSuccess("");
        setError(res.error);
      } else {
        localStorage.setItem('remembered_auth', 'true');
        router.push('/panel');
      }
    });
  };

  if (isChecking) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-900 z-[100]">
        <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-900 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black z-[100] font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 md:p-10 space-y-8 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] m-4"
      >
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20 mb-6 shadow-inner ring-1 ring-blue-500/30">
            <Lock className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2 font-oswald uppercase">MSA Muhasebe</h2>
          <p className="text-sm text-slate-400 font-medium tracking-wide">Güvenli Yönetim Paneli</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <label htmlFor="password" className="sr-only">Sistem Şifresi</label>
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoFocus
                className="w-full px-5 py-4 bg-slate-950/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-white placeholder-slate-500 transition-all outline-none"
                placeholder="Sistem şifresini girin..."
              />
            </div>
            
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="flex items-center gap-2 text-rose-400 text-sm bg-rose-500/20 backdrop-blur-md p-4 rounded-xl border border-rose-500/30 shadow-lg"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            {success && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-500/20 backdrop-blur-md p-4 rounded-xl border border-emerald-500/30 shadow-lg"
              >
                <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[10px] text-slate-950 font-black shrink-0">✓</div>
                <span>{success}</span>
              </motion.div>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending || !password}
            className="w-full flex items-center justify-center gap-2 py-4 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold tracking-wide transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_-3px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_-3px_rgba(59,130,246,0.5)]"
          >
            {isPending ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Giriş Yap</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-6 text-center">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">KORKMAZ KROM TASLAMA © 2026</p>
        </div>
      </motion.div>
    </div>
  );
}
