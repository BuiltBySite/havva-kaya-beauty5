import { verify, json, readBody, onlyPost } from "../lib/auth.mjs";

export default async (req) => {
  const bad = onlyPost(req); if (bad) return bad;
  const { password } = await readBody(req);
  return (await verify(password)) ? json({ ok: true }) : json({ error: "Şifre hatalı" }, 401);
};
export const config = { path: "/api/login" };
