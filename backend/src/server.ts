import { existsSync } from "node:fs";
import { networkInterfaces } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import { buatApp } from "./app.ts";
import { bacaKatalog } from "./katalog.ts";

const { values: pilihan } = parseArgs({
  options: {
    web: { type: "boolean", default: false }, // sajikan juga hasil build frontend
    wifi: { type: "boolean", default: false }, // bisa dibuka perangkat lain di jaringan yang sama
  },
});

// Sengaja bukan PORT dan HOST: nama umum itu sering diisi alat lain untuk frontend,
// sehingga backend bisa ikut menempati port yang salah.
const PORT = Number(process.env.BACKEND_PORT ?? 4400);
const HOST = process.env.BACKEND_HOST ?? (pilihan.wifi ? "0.0.0.0" : "127.0.0.1");
const FOLDER_GAMES = path.join(import.meta.dirname, "..", "games");
const FOLDER_KARYA = path.join(import.meta.dirname, "..", "karya");
const FOLDER_WEB = path.join(import.meta.dirname, "..", "..", "frontend", "dist");

if (pilihan.web && !existsSync(path.join(FOLDER_WEB, "index.html"))) {
  console.error("Hasil build frontend belum ada. Jalankan npm run build lebih dulu.");
  process.exit(1);
}

const folder = { folderGames: FOLDER_GAMES, folderKarya: FOLDER_KARYA };
const { karya, dilewati } = await bacaKatalog(folder);

console.log(`${karya.length} karya siap dicoba`);
for (const { folder, kesalahan } of dilewati) {
  console.warn(`Karya dilewati: ${folder}`);
  for (const pesan of kesalahan) console.warn(`  - ${pesan}`);
}

const app = buatApp({
  karya,
  ...folder,
  folderWeb: pilihan.web ? FOLDER_WEB : undefined,
});

app.listen(PORT, HOST, (error) => {
  if (error) {
    console.error(`Backend gagal menyala di port ${PORT}: ${error.message}`);
    process.exit(1);
  }
  console.log(`${pilihan.web ? "Karyaria" : "Backend"} menyala di http://localhost:${PORT}`);
  if (pilihan.wifi) {
    for (const alamat of alamatJaringan()) console.log(`Dari HP: http://${alamat}:${PORT}`);
  }
});

function alamatJaringan(): string[] {
  return Object.values(networkInterfaces())
    .flatMap((daftar) => daftar ?? [])
    .filter(({ family, internal }) => family === "IPv4" && !internal)
    .map(({ address }) => address);
}
