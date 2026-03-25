import prisma from '@/lib/prisma';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { ArrowDownRight, ArrowUpRight, Wallet, Activity, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function DashboardPage() {
  // Fetch overview data directly in RSC
  const transactions = await prisma.islem.findMany({
    where: { isDeleted: false },
    orderBy: { tarih: 'desc' },
    take: 10,
    include: {
      cari: true,
      kategori: true,
    },
  });

  const getTotals = async (tip: 'GELIR' | 'GIDER') => {
    const result = await prisma.islem.aggregate({
      _sum: { tutar: true },
      where: { kategori: { tip }, isDeleted: false },
    });
    return result._sum.tutar || 0;
  };

  const totalGelir = await getTotals('GELIR');
  const totalGider = await getTotals('GIDER');
  const bakiye = totalGelir - totalGider;

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Özet</h1>
          <p className="text-slate-500 mt-1 font-medium">Finansal durumunuzun genel görünümü.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/panel/islemler?add=true" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium tracking-wide shadow-md shadow-blue-500/20 transition-all flex items-center gap-2">
            <PlusCircle className="w-5 h-5" />
            Yeni İşlem
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Net Bakiye / Kasa */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col justify-between overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500">
            <Wallet className="w-32 h-32" />
          </div>
          <div className="text-slate-500 font-semibold tracking-wider text-sm mb-2 flex flex-row items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            NET DURUM / KASA
          </div>
          <div className="text-4xl font-bold text-slate-900 mb-2 mt-4 break-words" suppressHydrationWarning>
            {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(bakiye)}
          </div>
        </div>

        {/* Toplam Alacaklar / Gelirler */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col justify-between overflow-hidden relative group">
           <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500 text-emerald-500">
            <ArrowDownRight className="w-32 h-32" />
          </div>
          <div className="text-slate-500 font-semibold tracking-wider text-sm mb-2 flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
             TOPLAM ALACAKLAR (GELİR)
          </div>
          <div className="text-3xl font-bold text-emerald-600 mb-2 mt-4 break-words" suppressHydrationWarning>
            {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(totalGelir)}
          </div>
        </div>

        {/* Toplam Borçlar / Giderler */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col justify-between overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500 text-rose-500">
            <ArrowUpRight className="w-32 h-32" />
          </div>
          <div className="text-slate-500 font-semibold tracking-wider text-sm mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            TOPLAM BORÇLAR (GİDER)
          </div>
          <div className="text-3xl font-bold text-rose-600 mb-2 mt-4 break-words" suppressHydrationWarning>
             {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(totalGider)}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 tracking-tight">
            <Activity className="w-5 h-5 text-blue-500" />
            Son 10 Hareket
          </h3>
          <Link href="/panel/islemler" className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
            Tümünü Gör
          </Link>
        </div>
        <div className="overflow-x-auto">
          {transactions.length === 0 ? (
            <div className="p-8 text-center text-slate-500 font-medium">Henüz bir hareket bulunmuyor.</div>
          ) : (
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider font-semibold border-b border-slate-100">
                  <th className="px-6 py-4">Tarih</th>
                  <th className="px-6 py-4">Cari</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4 text-right">Tutar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((t: any) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-600" suppressHydrationWarning>
                      {format(new Date(t.tarih), 'dd MMM yyyy', { locale: tr })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-slate-900">{t.cari?.isim || 'Genel'}</div>
                      {t.aciklama && <div className="text-xs text-slate-500 truncate max-w-[200px] mt-0.5">{t.aciklama}</div>}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${
                        t.kategori.tip === 'GELIR' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {t.kategori.isim}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm font-bold text-right tracking-wide ${
                      t.kategori.tip === 'GELIR' ? 'text-emerald-600' : 'text-rose-600'
                    }`} suppressHydrationWarning>
                      {t.kategori.tip === 'GELIR' ? '+' : '-'} {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(t.tutar)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
