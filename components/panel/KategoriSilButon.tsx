"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteKategori } from "@/app/panel/kategoriler/actions";

export default function KategoriSilButon({ id, islemCount }: { id: number, islemCount: number }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (islemCount > 0) {
      alert("Bu kategoriye ait işlemler mevcut! Öncelikle içindeki işlemleri silmeli veya başka kategoriye taşımalısınız.");
      return;
    }

    if (confirm("Bu kategoriyi silmek istediğinize emin misiniz?")) {
      startTransition(async () => {
        const result = await deleteKategori(id);
        if (result?.error) {
          alert(result.error);
        }
      });
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isPending}
      className={`p-1.5 rounded-lg transition-colors ${
        islemCount > 0 
          ? "text-slate-300 cursor-not-allowed" 
          : "text-slate-400 hover:text-red-500 hover:bg-red-50"
      }`}
      title={islemCount > 0 ? "İçinde işlem var, silinemez" : "Kategoriyi Sil"}
    >
      <Trash2 className={`w-4 h-4 ${isPending ? 'animate-pulse' : ''}`} />
    </button>
  );
}
