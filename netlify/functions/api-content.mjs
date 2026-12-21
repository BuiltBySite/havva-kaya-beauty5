import { store } from "../lib/store.mjs";
import { json } from "../lib/auth.mjs";

export default async () => {
  const c = (await store().get("content", { type: "json" })) || { texts: {}, images: {}, config: {} };
  return json(c);
};
export const config = { path: "/api/content" };
