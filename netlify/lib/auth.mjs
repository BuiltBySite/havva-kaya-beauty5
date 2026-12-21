// Şifre doğrulama. Şifre sunucuda tuzlu scrypt özeti olarak saklanır, tarayıcıya hiç gönderilmez.
import crypto from "node:crypto";
import { store } from "./store.mjs";

const DEFAULT_PASSWORD = "admin123"; // İlk girişten sonra panelden değiştirin.
const digest = (pw, salt) => crypto.scryptSync(pw, salt, 32);

export async function verify(pw) {
  if (typeof pw !== "string" || !pw || pw.length > 200) return slow(false);
  const a = await store().get("auth", { type: "json" });
  let ok;
  if (!a) {
    const x = Buffer.from(pw), y = Buffer.from(DEFAULT_PASSWORD);
    ok = x.length === y.length && crypto.timingSafeEqual(x, y);
  } else {
    ok = crypto.timingSafeEqual(digest(pw, a.salt), Buffer.from(a.hash, "hex"));
  }
  return slow(ok);
}

async function slow(ok) {
  if (!ok) await new Promise((r) => setTimeout(r, 800));
  return ok;
}

export async function setPassword(pw) {
  const salt = crypto.randomBytes(16).toString("hex");
  await store().setJSON("auth", { salt, hash: digest(pw, salt).toString("hex"), updated: new Date().toISOString() });
}

export const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export async function readBody(req) {
  try { return await req.json(); } catch { return {}; }
}

export const onlyPost = (req) => (req.method === "POST" ? null : json({ error: "Yalnızca POST" }, 405));
