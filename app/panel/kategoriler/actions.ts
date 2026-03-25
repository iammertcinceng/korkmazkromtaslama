"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addKategori(formData: FormData) {
  const isim = formData.get("isim") as string;
  const tip = formData.get("tip") as "GELIR" | "GIDER";

  if (!isim || !tip) {
    return { error: "Lütfen isim ve tip seçiniz." };
  }

  try {
    await prisma.kategori.create({
      data: {
        isim,
        tip,
      },
    });

    revalidatePath("/panel/kategoriler");
    revalidatePath("/panel/islemler");
    revalidatePath("/panel");
    return { success: true };
  } catch (error) {
    console.error("Kategori ekleme hatası:", error);
    return { error: "Kategori kaydedilemedi." };
  }
}

export async function deleteKategori(id: number) {
  try {
    const islemCount = await prisma.islem.count({
      where: { kategoriId: id }
    });

    if (islemCount > 0) {
      return { error: "Bu kategoriye ait işlemler var! Önce işlemleri silmelisiniz." };
    }

    await prisma.kategori.delete({
      where: { id }
    });

    revalidatePath("/panel/kategoriler");
    revalidatePath("/panel/islemler");
    revalidatePath("/panel");
    return { success: true };
  } catch (error) {
    console.error("Kategori silme hatası:", error);
    return { error: "Kategori silinemedi." };
  }
}
