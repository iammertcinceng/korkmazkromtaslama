"use client";

import { useState, useTransition } from "react";
import { Key, AlertCircle, CheckCircle2 } from "lucide-react";
import { changeSystemPassword } from "@/app/panel/ayarlar/actions";

export default function PasswordChangeForm() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const formData = new FormData(e.currentTarget);
    const form = e.target as HTMLFormElement;

    startTransition(async () => {
      const result = await changeSystemPassword(formData);
      if (result.error) {
        setError(result.error);
      } else {
        setSuccess("Sistem şifreniz başarıyla güncellendi.");
        form.reset();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 text-red-500 text-xs bg-red-50 p-3 rounded-xl border border-red-100">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 text-emerald-600 text-xs bg-emerald-50 p-3 rounded-xl border border-emerald-100">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <input
        type="password"
        name="currentPassword"
        required
        placeholder="Mevcut Şifreniz"
        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans text-sm outline-none"
      />
      <input
        type="password"
        name="newPassword"
        required
        placeholder="Yeni Şifre"
        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans text-sm outline-none"
      />

      <button
        type="submit"
        disabled={isPending}
        className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all shadow-[0_0_20px_-5px_rgba(15,23,42,0.4)] active:scale-95 disabled:opacity-50"
      >
        <Key className="w-4 h-4" />
        {isPending ? "Güncelleniyor..." : "Sistem Şifresini Değiştir"}
      </button>
    </form>
  );
}
