// Mengumpulkan hasil build frontend, semua game, dan gambar karya ke folder dist, siap diunggah ke Cloudflare.
// Dijalankan lewat: npm run build:cloudflare
import { cp, mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { bacaKatalog } from "./katalog.ts";

const AKAR = path.join(import.meta.dirname, "..", "..");
const FOLDER_GAMES = path.join(AKAR, "backend", "games");
const FOLDER_KARYA = path.join(AKAR, "backend", "karya");
const HASIL = path.join(AKAR, "dist");
const FOLDER_WEB = path.join(HASIL, "web");
const BATAS_FILE = 25 * 1024 * 1024; // batas Cloudflare untuk satu file

const HEADERS = `/assets/*
  Cache-Control: public, max-age=31536000, immutable

# Game berjalan di iframe ber-sandbox, yang dianggap browser sebagai situs lain.
/games/*
  Access-Control-Allow-Origin: *
`;

const { karya, dilewati } = await bacaKatalog({ folderGames: FOLDER_GAMES, folderKarya: FOLDER_KARYA });
for (const { folder, kesalahan } of dilewati) {
  console.warn(`Karya dilewati: ${folder}`);
  for (const pesan of kesalahan) console.warn(`  - ${pesan}`);
}

await rm(HASIL, { recursive: true, force: true });
await mkdir(FOLDER_WEB, { recursive: true });
await cp(path.join(AKAR, "frontend", "dist"), FOLDER_WEB, { recursive: true });
for (const { jenis, slug } of karya) {
  const [asal, tujuan] = jenis === "game" ? [FOLDER_GAMES, "games"] : [FOLDER_KARYA, "karya"];
  await cp(path.join(asal, slug), path.join(FOLDER_WEB, tujuan, slug), { recursive: true });
}
await writeFile(path.join(FOLDER_WEB, "_headers"), HEADERS);

// Cloudflare tidak bisa membaca folder saat berjalan, jadi daftar karya ditulis ke dalam program.
await writeFile(
  path.join(HASIL, "worker.js"),
  `import { buatWorker } from "../backend/src/worker.ts";\n\nexport default buatWorker(${JSON.stringify(karya, null, 2)});\n`,
);

const terlaluBesar: string[] = [];
for (const file of await readdir(FOLDER_WEB, { recursive: true })) {
  const { size } = await stat(path.join(FOLDER_WEB, file));
  if (size > BATAS_FILE) terlaluBesar.push(`${file} (${(size / 1024 / 1024).toFixed(1)} MB)`);
}
if (terlaluBesar.length > 0) {
  console.error("Cloudflare menolak file di atas 25 MB. Kecilkan dulu:");
  for (const file of terlaluBesar) console.error(`  - ${file}`);
  process.exit(1);
}

console.log(`Siap untuk Cloudflare: ${karya.length} karya, di folder dist`);
