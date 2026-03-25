"use client";

import { useState } from "react";
import { Search, User, Phone, Mail, MapPin, Hash, X, Trash2, Edit3, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { deleteCari, updateCari } from "@/app/panel/cariler/actions";
import { useTransition } from "react";

export default function CarilerClientList({ contacts }: { contacts: any[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCari, setSelectedCari] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, startUpdateTransition] = useTransition();
  const router = useRouter();

  const filteredContacts = contacts.filter((c) => {
    if (!searchTerm) return true;
    const s = searchTerm.toLowerCase();
    return (
      c.isim.toLowerCase().includes(s) ||
      (c.telefon || "").toLowerCase().includes(s) ||
      (c.email || "").toLowerCase().includes(s) ||
      (c.adres || "").toLowerCase().includes(s) ||
      `CARI-${c.id}`.toLowerCase().includes(s)
    );
  });

  const handleDelete = async () => {
    if (!selectedCari || isDeleting) return;
    if (confirm(`"${selectedCari.isim}" adlı cariyi silmek istediğinize emin misiniz? Bu işlem geri alınamaz.`)) {
      setIsDeleting(true);
      const res = await deleteCari(selectedCari.id);
      setIsDeleting(false);
      if (res.error) {
        alert(res.error);
      } else {
        setSelectedCari(null);
        router.refresh();
      }
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedCari) return;
    const formData = new FormData(e.currentTarget);
    formData.append("id", selectedCari.id.toString());

    startUpdateTransition(async () => {
      const res = await updateCari(formData);
      if (res.error) {
        alert(res.error);
      } else {
        setIsEditing(false);
        setSelectedCari(null);
        router.refresh();
      }
    });
  };

  const closeModals = () => {
    setSelectedCari(null);
    setIsEditing(false);
  };

  return (
    <>
      {/* ARAMA */}
      <div className="relative w-full mb-6 group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
        <input
          type="text"
          placeholder="Cari ara (isim, telefon, e-posta, adres, ID)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]"
        />
      </div>

      {/* KARTlar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredContacts.map((c: any) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={c.id}
              onClick={() => { setSelectedCari(c); setIsEditing(false); }}
              className="bg-white p-6 rounded-2xl shadow-[0_5px_40px_-20px_rgba(0,0,0,0.05)] border border-slate-100 hover:border-slate-200 hover:shadow-[0_10px_40px_-20px_rgba(0,0,0,0.1)] transition-all group overflow-hidden relative cursor-pointer"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-300 pointer-events-none">
                <User className="w-32 h-32" />
              </div>

              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20 tracking-tighter">
                    {c.isim.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 leading-tight">{c.isim}</h3>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mt-0.5">
                      <Hash className="w-3 h-3" /> CARI-{c.id}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 relative z-10 text-sm font-medium text-slate-600 border-t border-slate-100 pt-4">
                {c.telefon && (
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <span>{c.telefon}</span>
                  </div>
                )}
                {c.email && (
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <span className="truncate">{c.email}</span>
                  </div>
                )}
                {c.adres && (
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-3.5 h-3.5" />
                    </span>
                    <span className="line-clamp-2 text-xs leading-relaxed opacity-90">{c.adres}</span>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between relative z-10">
                <div className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-50 text-slate-600">
                  {c._count.islemler} İşlem
                </div>
                <span className="text-sm font-semibold text-blue-600 group-hover:text-blue-800 transition-colors">
                  Detaylar &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredContacts.length === 0 && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-center">
            <FileText className="w-12 h-12 text-slate-200 mb-3" />
            <p className="text-slate-500 font-medium">Bu kriterlere uygun cari bulunamadı.</p>
          </div>
        )}
      </div>

      {/* DETAY / DÜZENLEME MODALI */}
      <AnimatePresence>
        {selectedCari && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center font-sans px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModals}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="flex flex-shrink-0 items-center justify-between p-5 border-b border-slate-100">
                <h2 className="text-lg font-bold tracking-tight text-slate-800">{isEditing ? 'Cariyi Düzenle' : 'Cari Detayları'}</h2>
                <button onClick={closeModals} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {isEditing ? (
                  <form id="update-cari-form" onSubmit={handleUpdate} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Cari / Firma Adı *</label>
                      <input name="isim" type="text" required defaultValue={selectedCari.isim} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Telefon</label>
                        <input name="telefon" type="text" defaultValue={selectedCari.telefon || ''} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">E-posta</label>
                        <input name="email" type="email" defaultValue={selectedCari.email || ''} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Adres / Notlar</label>
                      <textarea name="adres" rows={3} defaultValue={selectedCari.adres || ''} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none resize-none" />
                    </div>
                  </form>
                ) : (
                  <>
                    {/* Header */}
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md shadow-blue-500/20 tracking-tighter">
                        {selectedCari.isim.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{selectedCari.isim}</h3>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mt-0.5">
                          <Hash className="w-3 h-3" /> CARI-{selectedCari.id}
                        </div>
                      </div>
                    </div>

                    {/* Bilgiler */}
                    <div className="space-y-4 bg-slate-50 rounded-2xl p-5 border border-slate-100">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Toplam İşlem:</span>
                        <span className="font-bold text-slate-900">{selectedCari._count.islemler} adet</span>
                      </div>
                      {selectedCari.telefon && (
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-500 font-medium flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Telefon:</span>
                          <span className="font-bold text-slate-900">{selectedCari.telefon}</span>
                        </div>
                      )}
                      {selectedCari.email && (
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-500 font-medium flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> E-posta:</span>
                          <span className="font-bold text-slate-900">{selectedCari.email}</span>
                        </div>
                      )}
                      {selectedCari.adres && (
                        <div className="pt-2 border-t border-slate-200/60">
                          <div className="text-xs text-slate-500 font-medium mb-1 flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Adres / Not:</div>
                          <div className="text-sm font-semibold text-slate-700 leading-relaxed">{selectedCari.adres}</div>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="flex-shrink-0 p-4 border-t border-slate-100 flex justify-between gap-3 bg-slate-50/50">
                {isEditing ? (
                  <>
                    <button type="button" onClick={() => setIsEditing(false)} className="flex flex-1 items-center justify-center bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
                      İptal
                    </button>
                    <button type="submit" form="update-cari-form" disabled={isUpdating} className="flex flex-1 items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors disabled:opacity-50">
                      {isUpdating ? "Kaydediliyor..." : "Kaydet"}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleDelete}
                      disabled={isDeleting || selectedCari._count.islemler > 0}
                      title={selectedCari._count.islemler > 0 ? "İşlemi olan cari silinemez" : "Cariyi Sil"}
                      className="flex items-center justify-center p-2.5 bg-rose-100/50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex flex-1 items-center justify-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors"
                    >
                      <Edit3 className="w-4 h-4" /> Düzenle
                    </button>
                    <button
                      onClick={closeModals}
                      className="flex flex-1 items-center justify-center bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors"
                    >
                      Kapat
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
