import { store } from "../lib/store.mjs";
import { verify, json, readBody, onlyPost } from "../lib/auth.mjs";

const isObj = (o) => o && typeof o === "object" && !Array.isArray(o);

export default async (req) => {
  const bad = onlyPost(req); if (bad) return bad;
  const { password, content } = await readBody(req);
  if (!(await verify(password))) return json({ error: "Şifre hatalı" }, 401);
  if (!isObj(content) || !isObj(content.texts) || !isObj(content.images) || !isObj(content.config))
    return json({ error: "Geçersiz içerik" }, 400);
  const size = JSON.stringify(content).length;
  if (size > 2_000_000) return json({ error: "İçerik çok büyük" }, 413);
  for (const v of Object.values(content.images))
    if (typeof v !== "string" || !/^\/api\/img\/[a-f0-9-]{36}$/.test(v)) return json({ error: "Geçersiz görsel adresi" }, 400);
  const s = store();
  const prev = await s.get("content", { type: "json" });
  if (prev) await s.setJSON("content-onceki", prev);
  await s.setJSON("content", { texts: content.texts, images: content.images, config: content.config, updated: new Date().toISOString() });
  return json({ ok: true });
};
export const config = { path: "/api/save" };
