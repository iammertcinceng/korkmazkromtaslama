"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";

export async function changeSystemPassword(formData: FormData) {
  const currentPassword = formData.get("currentPassword") as string;
  const newPassword = formData.get("newPassword") as string;

  if (!currentPassword || !newPassword) {
    return { error: "Lütfen eski ve yeni şifreyi giriniz." };
  }

  try {
    const setting = await prisma.ayar.findUnique({
      where: { anahtar: "master_password" },
    });

    if (!setting) {
      return { error: "Sistemde şifre bulunamadı." };
    }

    const isMatch = await bcrypt.compare(currentPassword, setting.deger);
    if (!isMatch) {
      return { error: "Mevcut şifre hatalı." };
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.ayar.update({
      where: { anahtar: "master_password" },
      data: { deger: hashedPassword },
    });

    return { success: true };
  } catch (error) {
    console.error("Şifre değiştirme hatası:", error);
    return { error: "Sistemsel bir hata oluştu." };
  }
}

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

    revalidatePath("/panel/ayarlar");
    revalidatePath("/panel/islemler");
    return { success: true };
  } catch (error) {
    console.error("Kategori ekleme hatası:", error);
    return { error: "Kategori kaydedilemedi." };
  }
}
