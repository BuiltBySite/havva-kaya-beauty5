import { store } from "../lib/store.mjs";

export default async (req, context) => {
  const id = context?.params?.id || new URL(req.url).pathname.split("/").pop();
  if (!/^[a-f0-9-]{36}$/.test(id)) return new Response("Bulunamadı", { status: 404 });
  const r = await store().getWithMetadata("img/" + id, { type: "arrayBuffer" });
  if (!r) return new Response("Bulunamadı", { status: 404 });
  return new Response(r.data, {
    headers: { "content-type": r.metadata?.type || "image/jpeg", "cache-control": "public, max-age=31536000, immutable" },
  });
};
export const config = { path: "/api/img/:id" };
