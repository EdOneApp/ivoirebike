// Télécharge toutes les photos (Unsplash) et vidéos (Pexels) dans /public/media
// Usage : npm run media:download  puis  NEXT_PUBLIC_LOCAL_MEDIA=1 dans .env.local
import { readFileSync, mkdirSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const src = ["src/lib/data.ts", "src/lib/media.ts"].map((f) => readFileSync(join(root, f), "utf8")).join("\n");
const photos = [...new Set(src.match(/photo-\d+-[0-9a-f]+/g))];
const videos = [...src.matchAll(/id: "(\d+)",\s*src: "([^"]+)"/g)].map((m) => ({ id: m[1], url: m[2] }));

mkdirSync(join(root, "public/media/photos"), { recursive: true });
mkdirSync(join(root, "public/media/videos"), { recursive: true });

async function dl(url, out) {
  if (existsSync(out)) return console.log("✓ déjà présent", out);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  console.log("↓", out);
}

for (const id of photos) await dl(`https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=82&fm=jpg`, join(root, "public/media/photos", `${id}.jpg`));
for (const v of videos) await dl(v.url, join(root, "public/media/videos", `${v.id}.mp4`));
console.log(`\n${photos.length} photos et ${videos.length} vidéos prêtes. Ajoutez NEXT_PUBLIC_LOCAL_MEDIA=1 dans .env.local`);
