// Kalıcı veri deposu: canlı sitede Netlify Blobs, yerel testte klasör.
import { getStore } from "@netlify/blobs";
import fs from "node:fs";
import path from "node:path";

export function store() {
  if (process.env.HK_LOCAL_STORE) return localStore(process.env.HK_LOCAL_STORE);
  return getStore({ name: "havva-kaya-site", consistency: "strong" });
}

function localStore(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const f = (k) => path.join(dir, encodeURIComponent(k));
  const read = (k, o = {}) => {
    if (!fs.existsSync(f(k))) return null;
    const b = fs.readFileSync(f(k));
    return o.type === "json" ? JSON.parse(b) : o.type === "arrayBuffer" ? b : b.toString();
  };
  return {
    async get(k, o) { return read(k, o); },
    async getWithMetadata(k, o) {
      const data = read(k, o);
      if (data === null) return null;
      const m = fs.existsSync(f(k) + ".meta") ? JSON.parse(fs.readFileSync(f(k) + ".meta")) : {};
      return { data, metadata: m };
    },
    async set(k, d, o = {}) {
      fs.writeFileSync(f(k), Buffer.from(d));
      if (o.metadata) fs.writeFileSync(f(k) + ".meta", JSON.stringify(o.metadata));
    },
    async setJSON(k, d) { fs.writeFileSync(f(k), JSON.stringify(d)); },
  };
}
