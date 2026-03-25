import { Settings, Lock, Tag, Key, ShieldCheck, Trash2 } from 'lucide-react';
import PasswordChangeForm from '@/components/panel/PasswordChangeForm';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function SettingsPage() {
  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 font-sans pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 tracking-tight flex items-center gap-3">
             <Settings className="w-8 h-8 text-blue-500" />
             Ayarlar
           </h1>
           <p className="text-slate-500 mt-1 font-medium text-sm">Sistem ve güvenlik yapılandırması</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Güvenlik Ayarları */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500 text-slate-900">
              <ShieldCheck className="w-32 h-32" />
            </div>
            
            <div className="p-6 border-b border-slate-100/50 flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 tracking-tight">Güvenlik</h3>
            </div>
            
            <div className="p-6 relative z-10 space-y-4">
              <p className="text-sm text-slate-500 leading-relaxed font-medium">Sisteme girerken kullandığınız master (ana) şifreyi buradan güncelleyebilirsiniz.</p>
              <PasswordChangeForm />
            </div>
          </div>
        </div>

        {/* Bilgilendirmeler */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden relative group">
             <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500 text-slate-900">
               <ShieldCheck className="w-32 h-32" />
             </div>
             
             <div className="p-6 border-b border-slate-100/50 flex items-center gap-3 relative z-10">
               <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md">
                 <Trash2 className="w-5 h-5" />
               </div>
               <h3 className="text-lg font-bold text-slate-800 tracking-tight">Denetim ve Arşiv</h3>
             </div>
             
             <div className="p-6 relative z-10 space-y-4">
               <p className="text-sm text-slate-500 leading-relaxed font-medium">Sistemden silinen (arşivlenen) tüm kayıtları buradan inceleyebilirsiniz. Silinen kayıtlar toplam bakiye ve raporları etkilemez.</p>
               <Link href="/panel/islemler?silinenler=true" className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold text-sm transition-all active:scale-95">
                 <Trash2 className="w-4 h-4" />
                 Silinen Kayıtları İncele
               </Link>
             </div>
          </div>

          <div className="bg-white rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 p-6 relative">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 tracking-tight mb-2">
              <Tag className="w-4 h-4 text-blue-500" /> Etiket Sistemi Hakkında
            </h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              İşlem eklerken serbest metin olarak (Örn: Nakit, Acil, Veresiye, Kredi Kartı) etiket girebilirsiniz. Sistem bunları işlemler tablosunda otomatik renklendirir.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
