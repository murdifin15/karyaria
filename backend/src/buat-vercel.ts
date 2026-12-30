// Mengumpulkan situs, semua game, dan gambar karya ke folder dist, siap ditayangkan Vercel.
// Dijalankan lewat: npm run build:vercel
import path from "node:path";
import { kumpulkan } from "./kumpulkan.ts";

const AKAR = path.join(import.meta.dirname, "..", "..");

const { karya, dilewati } = await kumpulkan({
  folderGames: path.join(AKAR, "backend", "games"),
  folderKarya: path.join(AKAR, "backend", "karya"),
  folderWeb: path.join(AKAR, "frontend", "dist"),
  tujuan: path.join(AKAR, "dist"),
});

for (const { folder, kesalahan } of dilewati) {
  console.warn(`Karya dilewati: ${folder}`);
  for (const pesan of kesalahan) console.warn(`  - ${pesan}`);
}
console.log(`Siap untuk Vercel: ${karya.length} karya, di folder dist`);
