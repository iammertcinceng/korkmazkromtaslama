import prisma from '@/lib/prisma';
import { Users } from 'lucide-react';
import CariEkleModal from '@/components/panel/CariEkleModal';
import CarilerClientList from '@/components/panel/CarilerClientList';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ContactsPage() {
  const contacts = await prisma.cari.findMany({
    orderBy: { isim: 'asc' },
    include: {
      _count: {
        select: { islemler: true }
      }
    }
  });

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 tracking-tight flex items-center gap-3">
             <Users className="w-8 h-8 text-blue-500" />
             Cariler
           </h1>
           <p className="text-slate-500 mt-1 font-medium text-sm">Müşteriler, firmalar ve çalışanlar</p>
        </div>
        
        <div className="flex w-full sm:w-auto gap-3 items-center">
          <CariEkleModal />
        </div>
      </div>

      <CarilerClientList contacts={contacts} />
    </div>
  );
}
