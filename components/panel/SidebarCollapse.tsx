"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Receipt, Settings, Menu, X, LogOut, Layers } from 'lucide-react';
import clsx from 'clsx';
import { logout } from '@/app/panel/login/actions';

const MENU_ITEMS = [
  { name: 'Özet', href: '/panel', icon: LayoutDashboard },
  { name: 'Cariler', href: '/panel/cariler', icon: Users },
  { name: 'İşlemler', href: '/panel/islemler', icon: Receipt },
  { name: 'Kategoriler', href: '/panel/kategoriler', icon: Layers },
  { name: 'Ayarlar', href: '/panel/ayarlar', icon: Settings },
];

export default function SidebarCollapse() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Logo" className="w-8 h-8 rounded" />
          <h1 className="text-xl font-bold tracking-wider text-white">MSA <span className="text-blue-400">Panel</span></h1>
        </div>
        <button className="md:hidden text-white hover:text-gray-300" onClick={() => setIsOpen(false)}>
          <X className="w-6 h-6" />
        </button>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group",
                isActive 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-900/20" 
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon className={clsx("w-5 h-5", isActive ? "text-white" : "text-slate-400 group-hover:text-blue-400 transition-colors")} />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Çıkış Yap</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 h-14 bg-slate-900 border-b border-slate-800 flex items-center px-4 shadow-sm pb-[1px]">
        <button onClick={() => setIsOpen(true)} className="p-1 -ml-1 text-slate-300 hover:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
          <Menu className="w-6 h-6" />
        </button>
        <span className="ml-3 font-semibold text-white tracking-wide">Panel</span>
      </div>

      <div 
        className={clsx(
          "fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 shadow-xl shadow-black/20 transform transition-transform duration-300 ease-in-out font-sans",
          "md:relative md:translate-x-0 h-screen",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
