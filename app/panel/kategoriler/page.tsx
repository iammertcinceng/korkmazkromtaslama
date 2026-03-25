import prisma from '@/lib/prisma';
import { Tag, PlusCircle, TrendingDown, TrendingUp, Layers } from 'lucide-react';
import KategoriEkleModal from '@/components/panel/KategoriEkleModal';
import KategoriSilButon from '@/components/panel/KategoriSilButon';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function KategorilerPage() {
  const categories = await prisma.kategori.findMany({
    orderBy: { tip: 'asc' },
    include: {
      _count: {
        select: { islemler: true }
      }
    }
  });

  const gelirKategorileri = categories.filter((c: any) => c.tip === 'GELIR');
  const giderKategorileri = categories.filter((c: any) => c.tip === 'GIDER');

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 font-sans pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 tracking-tight flex items-center gap-3">
             <Layers className="w-8 h-8 text-blue-500" />
             Kategoriler
           </h1>
           <p className="text-slate-500 mt-1 font-medium text-sm">Gelir ve Gider kalemlerinizin yönetimi</p>
        </div>
        
        <KategoriEkleModal />
      </div>

      <div className="bg-white rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          
          {/* GELİR */}
          <div className="p-6 bg-slate-50/30">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-700 tracking-wide text-lg">GELİR KALEMLERİ</h4>
                  <p className="text-xs text-slate-500 font-medium">Alacak & tahsilat hesapları</p>
                </div>
            </div>

            <div className="space-y-3">
              {gelirKategorileri.map((c: any) => (
                <div key={c.id} className="group flex items-center justify-between p-4 rounded-xl bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-sm transition-all shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                  <div>
                    <div className="text-sm font-bold text-slate-700 group-hover:text-emerald-700 transition-colors uppercase tracking-wide">{c.isim}</div>
                    <div className="text-xs font-semibold text-slate-400 mt-1 flex items-center gap-1"><Tag className="w-3 h-3" /> {c._count.islemler} İşlem</div>
                  </div>
                  <KategoriSilButon id={c.id} islemCount={c._count.islemler} />
                </div>
              ))}
              {gelirKategorileri.length === 0 && (
                <div className="text-sm text-slate-400 font-medium italic p-4 border border-dashed border-slate-200 rounded-xl text-center bg-white">Henüz gelir kategorisi eklenmemiş.</div>
              )}
            </div>
          </div>

          {/* GİDER */}
          <div className="p-6 bg-slate-50/30">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shadow-sm">
                  <TrendingDown className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-rose-700 tracking-wide text-lg">GİDER KALEMLERİ</h4>
                  <p className="text-xs text-slate-500 font-medium">Masraf & ödeme hesapları</p>
                </div>
            </div>

            <div className="space-y-3">
              {giderKategorileri.map((c: any) => (
                <div key={c.id} className="group flex items-center justify-between p-4 rounded-xl bg-white border border-slate-100 hover:border-rose-200 hover:shadow-sm transition-all shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                  <div>
                    <div className="text-sm font-bold text-slate-700 group-hover:text-rose-700 transition-colors uppercase tracking-wide">{c.isim}</div>
                    <div className="text-xs font-semibold text-slate-400 mt-1 flex items-center gap-1"><Tag className="w-3 h-3" /> {c._count.islemler} İşlem</div>
                  </div>
                  <KategoriSilButon id={c.id} islemCount={c._count.islemler} />
                </div>
              ))}
              {giderKategorileri.length === 0 && (
                <div className="text-sm text-slate-400 font-medium italic p-4 border border-dashed border-slate-200 rounded-xl text-center bg-white">Henüz gider kategorisi eklenmemiş.</div>
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
