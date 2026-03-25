"use server";

import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { sealData, unsealData } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function login(password: string) {
  try {
    let setting = await prisma.ayar.findUnique({
      where: { anahtar: "master_password" },
    });

    // RECOVERY MODE: Eğer girilen şifre .env'deki RECOVERY_KEY ile eşleşirse şifreyi sıfırla
    const recoveryKey = process.env.RECOVERY_KEY;
    if (recoveryKey && password === recoveryKey) {
      const initialMasterPassword = process.env.INITIAL_MASTER_PASSWORD || "123456";
      const hashedBackup = await bcrypt.hash(initialMasterPassword, 10);

      if (setting) {
        await prisma.ayar.update({
          where: { anahtar: "master_password" },
          data: { deger: hashedBackup }
        });
      } else {
        await prisma.ayar.create({
          data: { anahtar: "master_password", deger: hashedBackup }
        });
      }
      return {
        reset: true,
        message: "Kurtarma modu aktif: Şifre başarıyla varsayılana sıfırlandı. Lütfen bu şifreyle tekrar girin."
      };
    }

    if (!setting) {
      // İlk Kurulum
      const initialMasterPassword = process.env.INITIAL_MASTER_PASSWORD;
      if (!initialMasterPassword) {
        return { error: "Sistemde henüz şifre ayarlanmamış (.env içinde INITIAL_MASTER_PASSWORD eksik)." };
      }

      if (password === initialMasterPassword) {
        const hashedPassword = await bcrypt.hash(password, 10);
        setting = await prisma.ayar.create({
          data: { anahtar: "master_password", deger: hashedPassword },
        });
      } else {
        return { error: "İlk kurulum için girdiğiniz şifre eşleşmiyor." };
      }
    } else {
      // Şifre Doğrulama
      const isMatch = await bcrypt.compare(password, setting.deger);
      if (!isMatch) {
        return { error: "Şifre hatalı, lütfen tekrar deneyin." };
      }
    }

    // Token oluştur
    const token = await sealData({ authenticated: true, role: "admin", timestamp: Date.now() });

    // Cookie'ye yaz
    (await cookies()).set("panel_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30, // 30 gün
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
      path: "/",
      sameSite: "lax",
      priority: "high",
    });

  } catch (error) {
    console.error("Login hatası:", error);
    return { error: "Sistemsel bir hata oluştu." };
  }

  redirect("/panel");
}

export async function logout() {
  (await cookies()).delete("panel_token");
  redirect("/panel/login");
}

export async function checkSession() {
  try {
    const token = (await cookies()).get("panel_token")?.value;
    if (!token) return { authenticated: false };

    const payload = await unsealData(token);
    return { authenticated: !!(payload && (payload as any).authenticated) };
  } catch (e) {
    return { authenticated: false };
  }
}
