"use client";

import { useState, useTransition, useEffect } from "react";
import { PlusCircle, X, AlertCircle } from "lucide-react";
import { addIslem } from "@/app/panel/islemler/actions";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { useRouter } from "next/navigation";

export default function IslemEkleModal({ cariler, kategoriler, autoOpenType }: { cariler: any[], kategoriler: any[], autoOpenType?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const [seciliTip, setSeciliTip] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    if (autoOpenType) {
      setIsOpen(true);
      if (autoOpenType === 'gelir' || autoOpenType === 'gider') {
        setSeciliTip(autoOpenType === 'gelir' ? 'GELIR' : 'GIDER');
      }
    }
  }, [autoOpenType]);

  const handleOpen = (type: string | null) => {
    setIsOpen(true);
    setSeciliTip(type === 'gelir' ? 'GELIR' : type === 'gider' ? 'GIDER' : '');
  };

  const closeModal = () => {
    setIsOpen(false);
    if (autoOpenType) {
      router.replace('/panel/islemler');
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await addIslem(formData);
      if (result.error) {
        setError(result.error);
      } else {
        closeModal();
      }
    });
  };

  const filteredKategoriler = seciliTip
    ? kategoriler.filter(k => k.tip === seciliTip)
    : kategoriler;

  return (
    <>
      <button
        onClick={() => handleOpen(null)}
        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-[0_0_20px_-5px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_-5px_rgba(37,99,235,0.6)] active:scale-95 whitespace-nowrap"
      >
        <PlusCircle className="w-4 h-4" />
        Yeni İşlem
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center font-sans px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <h2 className="text-xl font-bold tracking-tight text-slate-800">Yeni İşlem Ekle</h2>
                <button
                  onClick={closeModal}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {error && (
                  <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-4 rounded-xl border border-red-100">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex justify-between">
                      <span>İlgili Cari</span>
                      <span className="text-xs text-slate-400 font-normal">Opsiyonel</span>
                    </label>
                    <select
                      name="cariId"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm outline-none font-medium text-slate-700"
                    >
                      <option value="">Genel (Cari Bağımsız)</option>
                      {cariler.map((cari) => (
                        <option key={cari.id} value={cari.id}>{cari.isim}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">İşlem Tipi</label>
                      <select
                        value={seciliTip}
                        onChange={(e) => setSeciliTip(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm outline-none font-medium text-slate-700"
                      >
                        <option value="">İşlem Tipi Seçin</option>
                        <option value="GELIR">Gelir (Alacak)</option>
                        <option value="GIDER">Gider (Borç)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kategori *</label>
                      <select
                        name="kategoriId"
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm outline-none font-medium"
                      >
                        <option value="">Kategori Seçin...</option>
                        {filteredKategoriler.map((kat: any) => (
                          <option key={kat.id} value={kat.id}>
                            {kat.tip === 'GELIR' ? '🟢' : '🔴'} {kat.isim}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tutar (TL) *</label>
                      <input
                        name="tutar"
                        type="number"
                        step="0.01"
                        required
                        placeholder="Örn: 1500.50"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm outline-none font-bold text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tarih *</label>
                      <input
                        name="tarih"
                        type="date"
                        required
                        defaultValue={format(new Date(), 'yyyy-MM-dd')}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm outline-none font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Açıklama</label>
                      <input
                        name="aciklama"
                        placeholder="İşlem detayı..."
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Etiketler (virgülle ayırın)</label>
                      <input
                        name="etiketler"
                        type="text"
                        placeholder="Nakit, Fatura vs. (virgülle ayırın)"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-5 py-2.5 font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl text-sm transition-colors"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-md disabled:opacity-50"
                  >
                    {isPending ? "Kaydediliyor..." : "Kaydet"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
