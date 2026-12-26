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

/** Membuat folder games sementara yang dihapus setelah satu pengujian selesai. */
export async function buatFolderGames(): Promise<string> {
  const folder = await mkdtemp(path.join(tmpdir(), "lapakgame-"));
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
  const semuaFile: Record<string, string | null> = {
    "game.json": JSON.stringify({ ...infoContoh, ...info }),
    "index.html": "<!doctype html><title>Game uji</title>",
    "sampul.webp": "gambar",
    ...file,
  };
  await mkdir(path.join(folderGames, slug), { recursive: true });
  for (const [nama, isi] of Object.entries(semuaFile)) {
    if (isi !== null) await writeFile(path.join(folderGames, slug, nama), isi);
  }
}
