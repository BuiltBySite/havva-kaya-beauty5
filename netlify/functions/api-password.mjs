import { verify, setPassword, json, readBody, onlyPost } from "../lib/auth.mjs";

export default async (req) => {
  const bad = onlyPost(req); if (bad) return bad;
  const { password, newPassword } = await readBody(req);
  if (!(await verify(password))) return json({ error: "Mevcut şifre hatalı" }, 401);
  if (typeof newPassword !== "string" || newPassword.length < 8 || newPassword.length > 200)
    return json({ error: "Yeni şifre en az 8 karakter olmalı" }, 400);
  await setPassword(newPassword);
  return json({ ok: true });
};
export const config = { path: "/api/password" };
