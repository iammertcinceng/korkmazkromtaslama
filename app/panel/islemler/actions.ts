"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addIslem(formData: FormData) {
  const cariIdStr = formData.get("cariId") as string;
  const cariId = cariIdStr ? Number(cariIdStr) : null;
  const kategoriId = Number(formData.get("kategoriId"));
  const tutar = parseFloat(formData.get("tutar") as string);
  const tarih = formData.get("tarih") as string;
  const aciklama = formData.get("aciklama") as string;
  const etiketlerStr = formData.get("etiketler") as string;

  if (!kategoriId || isNaN(tutar) || !tarih) {
    return { error: "Lütfen gerekli alanları doldurun." };
  }

  const etiketler = etiketlerStr
    ? etiketlerStr.split(",").map((e) => e.trim()).filter((e) => e)
    : [];

  const now = new Date();
  const formatedDate = now.toLocaleDateString("tr-TR") + " " + now.toLocaleTimeString("tr-TR");

  const gecmis = [{
    tarih: formatedDate,
    mesaj: "Bu işlem eklendi.",
  }];

  try {
    await prisma.islem.create({
      data: {
        cariId,
        kategoriId,
        tutar,
        tarih: new Date(tarih),
        aciklama: aciklama || null,
        etiketler: JSON.stringify(etiketler),
        gecmis: JSON.stringify(gecmis),
      },
    });

    revalidatePath("/panel");
    revalidatePath("/panel/islemler");
    revalidatePath("/panel/cariler");
    return { success: true };
  } catch (error) {
    console.error("İşlem ekleme hatası:", error);
    return { error: "İşlem kaydedilirken bir hata oluştu." };
  }
}

export async function deleteIslem(id: number) {
  try {
    const existing = await prisma.islem.findUnique({ where: { id } });
    if (!existing) return { error: "İşlem bulunamadı." };

    const gecmis = typeof existing.gecmis === 'string' ? JSON.parse(existing.gecmis) : (existing.gecmis || []);
    
    const now = new Date();
    const formatedDate = now.toLocaleDateString("tr-TR") + " " + now.toLocaleTimeString("tr-TR");
    
    gecmis.push({
      tarih: formatedDate,
      mesaj: "Bu işlem silindi (Soft Delete).",
    });

    await prisma.islem.update({
      where: { id },
      data: { isDeleted: true, gecmis: JSON.stringify(gecmis) }
    });
    
    revalidatePath("/panel");
    revalidatePath("/panel/islemler");
    revalidatePath("/panel/cariler");
    return { success: true };
  } catch (error) {
    console.error("İşlem silme hatası:", error);
    return { error: "İşlem silinemedi." };
  }
}

export async function updateIslem(formData: FormData) {
  const id = Number(formData.get("id"));
  const cariIdStr = formData.get("cariId") as string;
  const cariId = cariIdStr ? Number(cariIdStr) : null;
  const kategoriId = Number(formData.get("kategoriId"));
  const tutar = parseFloat(formData.get("tutar") as string);
  const tarih = formData.get("tarih") as string;
  const aciklama = formData.get("aciklama") as string;
  const etiketlerStr = formData.get("etiketler") as string;

  if (!id || !kategoriId || isNaN(tutar) || !tarih) {
    return { error: "Lütfen gerekli alanları doldurun." };
  }

  const existing = await prisma.islem.findUnique({ where: { id }});
  if (!existing) return { error: "İşlem bulunamadı." };

  const etiketler = etiketlerStr
    ? etiketlerStr.split(",").map((e) => e.trim()).filter((e) => e)
    : [];

  const changes = [];
  if (existing.tutar !== tutar) {
    changes.push(`tutar ${existing.tutar} -> ${tutar} TL`);
  }

  const prevGecmisRaw = existing.gecmis;
  const gecmis = typeof prevGecmisRaw === "string" ? JSON.parse(prevGecmisRaw) : (Array.isArray(prevGecmisRaw) ? prevGecmisRaw : []);
  
  const now = new Date();
  const formatedDate = now.toLocaleDateString("tr-TR") + " " + now.toLocaleTimeString("tr-TR");

  if (changes.length > 0) {
    gecmis.push({
      tarih: formatedDate,
      mesaj: `${changes.join(', ')} olarak güncellendi.`,
    });
  } else {
      gecmis.push({
        tarih: formatedDate,
        mesaj: `Özet bilgiler güncellendi.`,
      });
  }

  try {
    await prisma.islem.update({
      where: { id },
      data: {
        cariId,
        kategoriId,
        tutar,
        tarih: new Date(tarih),
        aciklama: aciklama || null,
        etiketler: JSON.stringify(etiketler),
        gecmis: JSON.stringify(gecmis),
      },
    });

    revalidatePath("/panel");
    revalidatePath("/panel/islemler");
    revalidatePath("/panel/cariler");
    return { success: true };
  } catch (error) {
    console.error("İşlem güncelleme hatası:", error);
    return { error: "İşlem güncellenirken bir hata oluştu." };
  }
}

export async function restoreIslem(id: number) {
  try {
    const existing = await prisma.islem.findUnique({ where: { id } });
    if (!existing) return { error: "İşlem bulunamadı." };

    const gecmis = typeof existing.gecmis === 'string' ? JSON.parse(existing.gecmis) : (existing.gecmis || []);
    
    const now = new Date();
    const formatedDate = now.toLocaleDateString("tr-TR") + " " + now.toLocaleTimeString("tr-TR");
    
    gecmis.push({
      tarih: formatedDate,
      mesaj: "Bu işlem geri yüklendi.",
    });

    await prisma.islem.update({
      where: { id },
      data: { isDeleted: false, gecmis: JSON.stringify(gecmis) }
    });
    
    revalidatePath("/panel");
    revalidatePath("/panel/islemler");
    revalidatePath("/panel/cariler");
    return { success: true };
  } catch (error) {
    console.error("İşlem geri yükleme hatası:", error);
    return { error: "İşlem geri yüklenemedi." };
  }
}
