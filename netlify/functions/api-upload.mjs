import crypto from "node:crypto";
import { store } from "../lib/store.mjs";
import { verify, json, readBody, onlyPost } from "../lib/auth.mjs";

const TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export default async (req) => {
  const bad = onlyPost(req); if (bad) return bad;
  const { password, type, data } = await readBody(req);
  if (!(await verify(password))) return json({ error: "Şifre hatalı" }, 401);
  if (!TYPES.has(type) || typeof data !== "string") return json({ error: "Desteklenmeyen dosya" }, 400);
  const buf = Buffer.from(data, "base64");
  if (!buf.length || buf.length > 4_000_000) return json({ error: "Görsel en fazla 4 MB olabilir" }, 413);
  const id = crypto.randomUUID();
  await store().set("img/" + id, buf, { metadata: { type, uploaded: new Date().toISOString() } });
  return json({ ok: true, url: "/api/img/" + id });
};
export const config = { path: "/api/upload" };
