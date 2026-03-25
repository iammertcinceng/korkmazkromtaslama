"use client";

import { Trash2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SilinenlerToggle() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const showDeleted = searchParams.get("silinenler") === "true";

  const toggle = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (showDeleted) {
      params.delete("silinenler");
    } else {
      params.set("silinenler", "true");
    }
    router.push(`/panel/islemler?${params.toString()}`);
  };

  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all border whitespace-nowrap ${
        showDeleted 
          ? 'bg-amber-50 border-amber-200 text-amber-700 shadow-sm ring-2 ring-amber-500/10' 
          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
      }`}
    >
      <Trash2 className={`w-4 h-4 ${showDeleted ? 'text-amber-600' : 'text-slate-400'}`} />
      <span className="hidden sm:inline">{showDeleted ? "Silinenleri Gizle" : "Silinenleri Göster"}</span>
      <span className="sm:hidden">{showDeleted ? "Aktif" : "Silinenler"}</span>
    </button>
  );
}
