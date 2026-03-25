"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import { ArrowUpRight, ArrowDownRight, Search, FileText, Trash2, X, MoreVertical } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { deleteIslem, updateIslem, restoreIslem } from "@/app/panel/islemler/actions";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export default function IslemlerClientTablo({ transactions, cariler, kategoriler }: { transactions: any[], cariler: any[], kategoriler: any[] }) {
  const [mounted, setMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"ALL" | "GELIR" | "GIDER">("ALL");
  const [selectedIslem, setSelectedIslem] = useState<any>(null);
  const searchParams = useSearchParams();
  const showDeleted = searchParams.get("silinenler") === "true";
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, startUpdateTransition] = useTransition();
  const router = useRouter();

  // Hydration fix
  useEffect(() => {
    setMounted(true);
  }, []);

  // Filtreleme mantığı
  const filteredData = transactions.filter((t) => {
    if (filterType !== "ALL" && t.kategori.tip !== filterType) return false;
    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      const tags = typeof t.etiketler === 'string' ? JSON.parse(t.etiketler || '[]') : (t.etiketler || []);
      const tagsString = tags.join(" ").toLowerCase();
      const match = 
        (t.cari?.isim || 'Genel').toLowerCase().includes(s) ||
        t.kategori.isim.toLowerCase().includes(s) ||
        (t.aciklama || "").toLowerCase().includes(s) ||
        tagsString.includes(s) ||
        t.tutar.toString().includes(s);
      if (!match) return false;
    }
    return true;
  });

  const handleDelete = async () => {
    if (!selectedIslem || isDeleting) return;
    if (confirm("Bu işlemi arşivlemek (silmek) istediğinize emin misiniz?")) {
      setIsDeleting(true);
      const res = await deleteIslem(selectedIslem.id);
      setIsDeleting(false);
      if (res.error) {
        alert(res.error);
      } else {
        setSelectedIslem(null);
        router.refresh();
      }
    }
  };

  const handleRestore = async () => {
    if (!selectedIslem || isDeleting) return;
    if (confirm("Bu işlemi geri yüklemek istediğinize emin misiniz?")) {
      setIsDeleting(true);
      const res = await restoreIslem(selectedIslem.id);
      setIsDeleting(false);
      if (res.error) {
        alert(res.error);
      } else {
        setSelectedIslem(null);
        router.refresh();
      }
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedIslem) return;
    const formData = new FormData(e.currentTarget);
    formData.append("id", selectedIslem.id.toString());
    startUpdateTransition(async () => {
      const res = await updateIslem(formData);
      if (res.error) {
        alert(res.error);
      } else {
        setIsEditing(false);
        setSelectedIslem(null);
        router.refresh();
      }
    });
  };

  const closeModals = () => {
    setSelectedIslem(null);
    setIsEditing(false);
  };

  // Locale safe currency formatter helper
  const formatTRY = (val: number) => {
    if (!mounted) return `${val} TL`;
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(val);
  };

  const formatDate = (date: any) => {
    if (!mounted) return "";
    return format(new Date(date), 'dd MMM yyyy', { locale: tr });
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
        <div className="relative flex-1 w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="İşlem ara (cari, kategori, etiket, tutar, açıklama)..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]"
          />
        </div>
        
        <div className="flex w-full sm:w-auto bg-slate-100 p-1 rounded-xl shadow-inner overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setFilterType("ALL")}
            className={`flex-1 sm:flex-none px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${filterType === 'ALL' ? 'bg-white text-slate-800 shadow shadow-black/5' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Tümü
          </button>
          <button 
            onClick={() => setFilterType("GELIR")}
            className={`flex-1 sm:flex-none px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${filterType === 'GELIR' ? 'bg-emerald-50 text-emerald-700 shadow shadow-emerald-900/5' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Gelirler
          </button>
          <button 
            onClick={() => setFilterType("GIDER")}
            className={`flex-1 sm:flex-none px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${filterType === 'GIDER' ? 'bg-rose-50 text-rose-700 shadow shadow-rose-900/5' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Giderler
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden relative min-h-[400px]">
        <div className="overflow-x-auto">
          {filteredData.length === 0 ? (
            <div className="p-16 flex flex-col items-center justify-center text-center">
               <FileText className="w-12 h-12 text-slate-200 mb-3" />
               <p className="text-slate-500 font-medium">Bu kriterlere uygun işlem bulunamadı.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider font-semibold border-b border-slate-100">
                  <th className="px-6 py-4">İşlem Detayı</th>
                  <th className="px-6 py-4">Tarih</th>
                  <th className="px-6 py-4">Kategori / Etiket</th>
                  <th className="px-6 py-4 text-right">Tutar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <AnimatePresence>
                  {filteredData.map((t: any) => {
                    const isGelir = t.kategori.tip === 'GELIR';
                    const tags = typeof t.etiketler === 'string' ? JSON.parse(t.etiketler || '[]') : (t.etiketler || []);
                    
                    return (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        key={t.id} 
                        onClick={() => setSelectedIslem(t)}
                        className={`hover:bg-slate-50/80 transition-colors group cursor-pointer ${t.isDeleted ? 'bg-slate-50/50 opacity-70 italic' : ''}`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-inner flex-shrink-0 ${
                              t.isDeleted 
                                ? 'bg-slate-200 text-slate-400' 
                                : isGelir ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                            }`}>
                              {t.isDeleted ? <Trash2 className="w-5 h-5" /> : (isGelir ? <ArrowDownRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />)}
                            </div>
                            <div>
                               <div className="flex items-center gap-2">
                                 <div className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                   {t.cari?.isim || 'Genel'}
                                 </div>
                                 {mounted && t.isDeleted && (
                                   <span className="text-[10px] font-black bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded uppercase tracking-tighter">SİLİNDİ</span>
                                 )}
                               </div>
                              {t.aciklama && <div className="text-xs text-slate-500 truncate max-w-[250px] mt-0.5">{t.aciklama}</div>}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-600">
                          {formatDate(t.tarih)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap items-center gap-1.5 max-w-xs">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold uppercase tracking-wider ${
                              isGelir ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                            }`}>
                              {t.kategori.isim}
                            </span>
                            {tags.map((tag: string) => (
                              <span key={tag} className="inline-flex items-center px-1.5 py-0.5 border border-slate-200 bg-white rounded-md text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className={`px-6 py-4 text-sm font-bold text-right tracking-wide flex items-center justify-end gap-3 ${
                          isGelir ? 'text-emerald-600' : 'text-rose-600'
                        }`}>
                          <span suppressHydrationWarning>{isGelir ? '+' : '-'} {formatTRY(t.tutar)}</span>
                          <MoreVertical className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* DETAY MODALI */}
      <AnimatePresence>
        {selectedIslem && (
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
              className={`relative ${isEditing ? 'max-w-lg' : 'max-w-sm'} w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col`}
            >
              <div className="flex flex-shrink-0 items-center justify-between p-5 border-b border-slate-100">
                <h2 className="text-lg font-bold tracking-tight text-slate-800">
                  {isEditing ? 'İşlemi Düzenle' : 'İşlem Detayları'}
                </h2>
                <div className="flex items-center gap-2">
                  {selectedIslem.isDeleted && !isEditing && (
                    <span className="text-[10px] font-black bg-rose-100 text-rose-600 px-2 py-1 rounded-lg uppercase tracking-wider">ARŞİVLENMİŞ</span>
                  )}
                  <button onClick={closeModals} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                 {isEditing ? (
                   <form id="update-form" className="space-y-4">
                     <div>
                       <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex justify-between">
                          <span>İlgili Cari</span>
                          <span className="text-xs text-slate-400 font-normal">Opsiyonel</span>
                       </label>
                       <select name="cariId" defaultValue={selectedIslem.cariId || ""} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none">
                         <option value="">Genel (Cari Bağımsız)</option>
                         {cariler.map((cari) => <option key={cari.id} value={cari.id}>{cari.isim}</option>)}
                       </select>
                     </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       <div>
                         <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kategori *</label>
                         <select name="kategoriId" defaultValue={selectedIslem.kategoriId} required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none">
                           {kategoriler.map((kat) => <option key={kat.id} value={kat.id}>{kat.tip === 'GELIR' ? '🟢' : '🔴'} {kat.isim}</option>)}
                         </select>
                       </div>
                       <div>
                         <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tutar (TL) *</label>
                         <input name="tutar" type="number" step="0.01" defaultValue={selectedIslem.tutar} required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none font-bold" />
                       </div>
                     </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       <div>
                         <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tarih *</label>
                         <input name="tarih" type="date" required defaultValue={format(new Date(selectedIslem.tarih), 'yyyy-MM-dd')} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none" />
                       </div>
                       <div>
                         <label className="block text-sm font-semibold text-slate-700 mb-1.5">Açıklama</label>
                         <input name="aciklama" defaultValue={selectedIslem.aciklama || ''} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none" />
                       </div>
                     </div>
                     <div>
                       <label className="block text-sm font-semibold text-slate-700 mb-1.5">Etiketler (virgülle ayırın)</label>
                       <input name="etiketler" defaultValue={Array.isArray(JSON.parse(selectedIslem.etiketler || '[]')) ? JSON.parse(selectedIslem.etiketler || '[]').join(', ') : ''} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-sm outline-none" />
                     </div>
                   </form>
                 ) : (
                 <>
                    <div className="text-center">
                       <div className="text-sm font-medium text-slate-500 mb-1">Tutar</div>
                       <div className={`text-4xl font-black tracking-tighter ${selectedIslem.kategori.tip === 'GELIR' ? 'text-emerald-600' : 'text-rose-600'}`}>
                         {formatTRY(selectedIslem.tutar)}
                       </div>
                    </div>

                    <div className="space-y-4 bg-slate-50 rounded-2xl p-5 border border-slate-100">
                       <div className="flex justify-between items-center text-sm">
                         <span className="text-slate-500 font-medium">Cari / Firma:</span>
                         <span className="font-bold text-slate-900">{selectedIslem.cari?.isim || 'Genel (Cari Bağımsız)'}</span>
                       </div>
                       <div className="flex justify-between items-center text-sm">
                         <span className="text-slate-500 font-medium">Kategori:</span>
                         <span className="font-bold text-slate-900">{selectedIslem.kategori.isim}</span>
                       </div>
                       <div className="flex justify-between items-center text-sm">
                         <span className="text-slate-500 font-medium">Tarih:</span>
                         <span className="font-bold text-slate-900">{formatDate(selectedIslem.tarih)}</span>
                       </div>
                       
                       {typeof selectedIslem.etiketler === 'string' ? JSON.parse(selectedIslem.etiketler || '[]').length > 0 : (selectedIslem.etiketler || []).length > 0 ? (
                         <div className="pt-2 border-t border-slate-200/60">
                           <div className="text-xs text-slate-500 font-medium mb-2">Etiketler:</div>
                           <div className="flex flex-wrap gap-1.5">
                             {(typeof selectedIslem.etiketler === 'string' ? JSON.parse(selectedIslem.etiketler) : selectedIslem.etiketler).map((tag: string) => (
                               <span key={tag} className="inline-flex items-center px-2 py-0.5 border border-slate-200 bg-white rounded-md text-xs font-semibold text-slate-500 uppercase">
                                 {tag}
                               </span>
                             ))}
                           </div>
                         </div>
                       ) : null}

                       {selectedIslem.aciklama && (
                          <div className="pt-2 border-t border-slate-200/60">
                            <div className="text-xs text-slate-500 font-medium mb-1">Açıklama / Not:</div>
                            <div className="text-sm font-semibold text-slate-700 leading-relaxed">{selectedIslem.aciklama}</div>
                          </div>
                       )}
                    </div>

                    {/* GEÇMİŞ (History) */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-4 max-h-32 overflow-y-auto w-full text-xs">
                      <p className="font-semibold text-slate-500 mb-2 tracking-wide uppercase">İşlem Geçmişi</p>
                      <ul className="space-y-2 border-l-2 border-slate-200 pl-3 ml-1">
                        {(() => {
                          const gecmisArray = typeof selectedIslem.gecmis === 'string' ? JSON.parse(selectedIslem.gecmis) : (selectedIslem.gecmis || []);
                          return gecmisArray.map((g: any, i: number) => (
                            <li key={i} className="text-slate-500 relative">
                              <div className="absolute -left-[17px] top-1.5 w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                              <span className="font-semibold block">{g.tarih}</span>
                              <span>{g.mesaj}</span>
                            </li>
                          ));
                        })()}
                      </ul>
                    </div>
                 </>
                 )}
              </div>

              <div className="flex-shrink-0 p-4 border-t border-slate-100 flex justify-between gap-3 bg-slate-50/50">
                 {isEditing ? (
                   <>
                     <button type="button" onClick={(e) => { e.stopPropagation(); setIsEditing(false); }} className="flex flex-1 items-center justify-center bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
                       İptal
                     </button>
                     <button type="button" disabled={isUpdating} onClick={(e) => { e.stopPropagation(); const form = document.getElementById('update-form') as HTMLFormElement; if (form) form.requestSubmit(); }} className="flex flex-1 items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors disabled:opacity-50">
                       {isUpdating ? "Kaydediliyor..." : "Kaydet"}
                     </button>
                   </>
                 ) : (
                   <>
                     {selectedIslem.isDeleted ? (
                       <button 
                         type="button"
                         onClick={(e) => { e.stopPropagation(); handleRestore(); }}
                         disabled={isDeleting}
                         className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md disabled:opacity-50"
                       >
                         <ArrowUpRight className="w-4 h-4" /> İşlemi Geri Yükle
                       </button>
                     ) : (
                       <>
                         <button 
                          type="button"
                          onClick={(e) => { e.stopPropagation(); handleDelete(); }}
                          disabled={isDeleting}
                          className="flex items-center justify-center p-2.5 bg-rose-100/50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors disabled:opacity-50"
                          title="İşlemi Sil"
                         >
                           <Trash2 className="w-5 h-5" />
                         </button>
                         <button 
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
                          className="flex flex-1 items-center justify-center bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors"
                         >
                           Düzenle
                         </button>
                       </>
                     )}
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
