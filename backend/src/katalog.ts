import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { periksaInfoGame, slugValid, type Game } from "./game.ts";

export type GameDilewati = { folder: string; kesalahan: string[] };
export type Katalog = { games: Game[]; dilewati: GameDilewati[] };

/** Membaca semua folder game. Folder yang salah dicatat, tidak menghentikan yang lain. */
export async function bacaKatalog(folderGames: string): Promise<Katalog> {
  const isi = await readdir(folderGames, { withFileTypes: true });
  const games: Game[] = [];
  const dilewati: GameDilewati[] = [];

  for (const item of isi) {
    if (!item.isDirectory() || item.name.startsWith(".")) continue;
    const hasil = await bacaGame(folderGames, item.name);
    if (Array.isArray(hasil)) dilewati.push({ folder: item.name, kesalahan: hasil });
    else games.push(hasil);
  }

  // Terbaru lebih dulu. Bila tanggalnya sama, urut abjad.
  games.sort(
    (a, b) => b.tanggalRilis.localeCompare(a.tanggalRilis) || a.judul.localeCompare(b.judul, "id"),
  );
  return { games, dilewati };
}

/** Mengembalikan game, atau daftar kesalahan bila foldernya tidak memenuhi aturan. */
async function bacaGame(folderGames: string, slug: string): Promise<Game | string[]> {
  if (!slugValid(slug)) {
    return ["nama folder hanya boleh huruf kecil, angka, dan tanda hubung, contoh injak-petak"];
  }

  const folder = path.join(folderGames, slug);
  let isiFile: string;
  try {
    isiFile = await readFile(path.join(folder, "game.json"), "utf8");
  } catch (error) {
    const kode = (error as NodeJS.ErrnoException).code;
    return [kode === "ENOENT" ? "game.json tidak ada" : `game.json tidak bisa dibaca (${kode})`];
  }

  const hasil = periksaInfoGame(isiFile);
  const kesalahan = hasil.valid ? [] : [...hasil.kesalahan];
  if (!(await fileAda(path.join(folder, "index.html")))) kesalahan.push("index.html tidak ada");
  if (hasil.valid && !(await fileAda(path.join(folder, hasil.info.sampul)))) {
    kesalahan.push(`sampul: file ${hasil.info.sampul} tidak ada`);
  }
  if (!hasil.valid || kesalahan.length > 0) return kesalahan;

  const { sampul, ...info } = hasil.info;
  return {
    slug,
    ...info,
    urlSampul: `/games/${slug}/${sampul}`,
    urlMain: `/games/${slug}/index.html`,
  };
}

async function fileAda(lokasi: string): Promise<boolean> {
  try {
    return (await stat(lokasi)).isFile();
  } catch {
    return false;
  }
}
