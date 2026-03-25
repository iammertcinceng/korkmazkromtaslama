import prisma from '@/lib/prisma';
import { Receipt } from 'lucide-react';
import IslemEkleModal from '@/components/panel/IslemEkleModal';
import IslemlerClientTablo from '@/components/panel/IslemlerClientTablo';
import SilinenlerToggle from '@/components/panel/SilinenlerToggle';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function TransactionsPage(props: { searchParams?: Promise<{ add?: string, silinenler?: string }> }) {
  const searchParams = await props.searchParams;
  const addAction = searchParams?.add;
  const showDeleted = searchParams?.silinenler === 'true';

  const transactions = await prisma.islem.findMany({
    where: showDeleted ? undefined : { isDeleted: false },
    orderBy: { tarih: 'desc' },
    include: {
      cari: true,
      kategori: true,
    },
  });

  const cariler = await prisma.cari.findMany({ select: { id: true, isim: true }, orderBy: { isim: 'asc' } });
  const kategoriler = await prisma.kategori.findMany({ select: { id: true, isim: true, tip: true }, orderBy: { isim: 'asc' } });

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 tracking-tight flex items-center gap-3">
             <Receipt className="w-8 h-8 text-blue-500" />
             İşlemler
           </h1>
           <p className="text-slate-500 mt-1 font-medium text-sm">Tüm gelir ve gider hareketleriniz</p>
        </div>
        
        <div className="flex w-full sm:w-auto gap-2 items-center justify-between sm:justify-end">
          <SilinenlerToggle />
          <IslemEkleModal cariler={cariler} kategoriler={kategoriler} autoOpenType={addAction} />
        </div>
      </div>

      <IslemlerClientTablo transactions={transactions} cariler={cariler} kategoriler={kategoriler} />
    </div>
  );
}
