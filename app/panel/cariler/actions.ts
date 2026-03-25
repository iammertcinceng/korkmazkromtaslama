"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addCari(formData: FormData) {
  const isim = formData.get("isim") as string;
  const telefon = formData.get("telefon") as string;
  const email = formData.get("email") as string;
  const adres = formData.get("adres") as string;

  if (!isim || isim.trim() === "") {
    return { error: "Cari ismi zorunludur." };
  }

  try {
    await prisma.cari.create({
      data: {
        isim,
        telefon: telefon || null,
        email: email || null,
        adres: adres || null,
      },
    });

    revalidatePath("/panel");
    revalidatePath("/panel/cariler");
    return { success: true };
  } catch (error) {
    console.error("Cari ekleme hatası:", error);
    return { error: "Cari eklenirken bir hata oluştu." };
  }
}

export async function updateCari(formData: FormData) {
  const id = Number(formData.get("id"));
  const isim = formData.get("isim") as string;
  const telefon = formData.get("telefon") as string;
  const email = formData.get("email") as string;
  const adres = formData.get("adres") as string;

  if (!id || !isim || isim.trim() === "") {
    return { error: "Cari ismi zorunludur." };
  }

  try {
    await prisma.cari.update({
      where: { id },
      data: {
        isim,
        telefon: telefon || null,
        email: email || null,
        adres: adres || null,
      },
    });

    revalidatePath("/panel");
    revalidatePath("/panel/cariler");
    return { success: true };
  } catch (error) {
    console.error("Cari güncelleme hatası:", error);
    return { error: "Cari güncellenirken bir hata oluştu." };
  }
}

export async function deleteCari(id: number) {
  try {
    const islemCount = await prisma.islem.count({ where: { cariId: id } });
    if (islemCount > 0) {
      return { error: `Bu cariye bağlı ${islemCount} adet işlem var. Önce işlemleri başka cariye taşıyın veya silin.` };
    }

    await prisma.cari.delete({ where: { id } });

    revalidatePath("/panel");
    revalidatePath("/panel/cariler");
    return { success: true };
  } catch (error) {
    console.error("Cari silme hatası:", error);
    return { error: "Cari silinemedi." };
  }
}
