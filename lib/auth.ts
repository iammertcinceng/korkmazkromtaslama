import { SignJWT, jwtVerify } from "jose";

const secretKey = process.env.JWT_SECRET || "korkmaz_panel_secret_2026_change_me";
const key = new TextEncoder().encode(secretKey);

export async function sealData(payload: any, expiresIn = "30d") {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(key);
}

export async function unsealData(token: string) {
  try {
    const { payload } = await jwtVerify(token, key);
    return payload;
  } catch (error) {
    return null;
  }
}
