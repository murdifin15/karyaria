import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { onTestFinished } from "vitest";

export const infoContoh = {
  judul: "Injak Petak",
  deskripsi: "Injak petak yang menyala sebelum waktu habis.",
  kategori: "refleks",
  sampul: "sampul.webp",
  rasio: "1:1",
  kontrol: { keyboard: "Tombol angka 1-9", sentuh: "Sentuh petak yang menyala" },
  skor: { urutan: "tertinggi", satuan: "poin" },
  tanggalRilis: "2026-12-26",
};

export const webContoh = {
  jenis: "web",
  judul: "Kamus Contoh",
  deskripsi: "Mencari arti kata dengan cepat.",
  penjelasan: "Ketik satu kata, lalu artinya muncul.",
  sampul: "sampul.webp",
  gambar: [],
  tautan: "https://kamus.example.com",
  tanggalRilis: "2026-12-20",
};

export const appContoh = {
  jenis: "app",
  judul: "Catatan Contoh",
  deskripsi: "Mencatat belanja harian.",
  penjelasan: "Tulis belanjaan, lalu lihat totalnya.",
  sampul: "sampul.webp",
  gambar: ["layar-1.webp"],
  unduhan: {
    alamat: "https://github.com/contoh/catatan/releases/download/v1.0/catatan.apk",
    versi: "1.0",
    ukuran: "18 MB",
    androidMinimal: "8.0",
  },
  tanggalRilis: "2026-12-10",
};

/** Membuat folder sementara yang dihapus setelah satu pengujian selesai. */
export async function buatFolder(): Promise<string> {
  const folder = await mkdtemp(path.join(tmpdir(), "karyaria-"));
  onTestFinished(() => rm(folder, { recursive: true, force: true }));
  return folder;
}

/** Memasang game lengkap. `file` menimpa isi file; nilai null berarti file tidak dibuat. */
export async function pasangGame(
  folderGames: string,
  slug: string,
  info: object = {},
  file: Record<string, string | null> = {},
): Promise<void> {
  await tulisFolder(path.join(folderGames, slug), {
    "game.json": JSON.stringify({ ...infoContoh, ...info }),
    "index.html": "<!doctype html><title>Game uji</title>",
    "sampul.webp": "gambar",
    ...file,
  });
}

/** Memasang web atau app lengkap. */
export async function pasangKarya(
  folderKarya: string,
  slug: string,
  info: object = webContoh,
  file: Record<string, string | null> = {},
): Promise<void> {
  await tulisFolder(path.join(folderKarya, slug), {
    "karya.json": JSON.stringify(info),
    "sampul.webp": "gambar",
    "layar-1.webp": "gambar",
    ...file,
  });
}

/** Satu game, satu web, dan satu app, untuk menguji Express dan hasil build dengan isi yang sama. */
export async function buatKatalogContoh() {
  const folder = { folderGames: await buatFolder(), folderKarya: await buatFolder() };
  await pasangGame(folder.folderGames, "injak-petak");
  await pasangKarya(folder.folderKarya, "kamus");
  await pasangKarya(folder.folderKarya, "catatan", appContoh);
  return folder;
}

async function tulisFolder(folder: string, semuaFile: Record<string, string | null>) {
  await mkdir(folder, { recursive: true });
  for (const [nama, isi] of Object.entries(semuaFile)) {
    if (isi !== null) await writeFile(path.join(folder, nama), isi);
  }
}
