import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { periksaInfoGame, type Game } from "./game.ts";
import { slugValid, type HasilPeriksa } from "./isian.ts";
import { periksaInfoKarya, type App, type Karya, type Web } from "./karya.ts";

export type FolderKatalog = {
  folderGames: string;
  /** Berisi web dan app. */
  folderKarya: string;
};
export type KaryaDilewati = { folder: string; kesalahan: string[] };
export type Katalog = { karya: Karya[]; dilewati: KaryaDilewati[] };

/** Karya, atau daftar kesalahan bila foldernya tidak memenuhi aturan. */
type Hasil<T> = T | string[];

/** Membaca semua folder karya. Folder yang salah dicatat, tidak menghentikan yang lain. */
export async function bacaKatalog({ folderGames, folderKarya }: FolderKatalog): Promise<Katalog> {
  const karya: Karya[] = [];
  const dilewati: KaryaDilewati[] = [];

  // Game dibaca lebih dulu, jadi bila nama foldernya kembar, yang dilewati web atau app-nya.
  const sumber = [
    { induk: folderGames, nama: "games", baca: bacaGame },
    { induk: folderKarya, nama: "karya", baca: bacaKarya },
  ];
  for (const { induk, nama, baca } of sumber) {
    for (const slug of await daftarFolder(induk)) {
      let hasil: Hasil<Karya>;
      if (!slugValid(slug)) {
        hasil = ["nama folder hanya boleh huruf kecil, angka, dan tanda hubung, contoh injak-petak"];
      } else if (karya.some((lain) => lain.slug === slug)) {
        hasil = ["nama folder ini sudah dipakai sebuah game"];
      } else {
        hasil = await baca(path.join(induk, slug), slug);
      }
      if (Array.isArray(hasil)) dilewati.push({ folder: `${nama}/${slug}`, kesalahan: hasil });
      else karya.push(hasil);
    }
  }

  // Terbaru lebih dulu. Bila tanggalnya sama, urut abjad.
  karya.sort(
    (a, b) => b.tanggalRilis.localeCompare(a.tanggalRilis) || a.judul.localeCompare(b.judul, "id"),
  );
  return { karya, dilewati };
}

async function daftarFolder(induk: string): Promise<string[]> {
  const isi = await readdir(induk, { withFileTypes: true });
  return isi.filter((item) => item.isDirectory() && !item.name.startsWith(".")).map(({ name }) => name);
}

async function bacaGame(folder: string, slug: string): Promise<Hasil<Game>> {
  const hasil = await bacaInfo(folder, "game.json", periksaInfoGame);
  const kesalahan = hasil.valid
    ? await gambarHilang(folder, { sampul: hasil.info.sampul })
    : [...hasil.kesalahan];
  if (!(await fileAda(path.join(folder, "index.html")))) kesalahan.push("index.html tidak ada");
  if (!hasil.valid || kesalahan.length > 0) return kesalahan;

  const { sampul, ...info } = hasil.info;
  return {
    jenis: "game",
    slug,
    ...info,
    urlSampul: `/games/${slug}/${sampul}`,
    urlMain: `/games/${slug}/index.html`,
  };
}

async function bacaKarya(folder: string, slug: string): Promise<Hasil<Web | App>> {
  const hasil = await bacaInfo(folder, "karya.json", periksaInfoKarya);
  if (!hasil.valid) return hasil.kesalahan;

  const { sampul, gambar, ...info } = hasil.info;
  const kesalahan = await gambarHilang(folder, {
    sampul,
    ...Object.fromEntries(gambar.map((nama, i) => [`gambar.${i}`, nama])),
  });
  if (kesalahan.length > 0) return kesalahan;

  return {
    slug,
    ...info,
    urlSampul: `/karya/${slug}/${sampul}`,
    urlGambar: gambar.map((nama) => `/karya/${slug}/${nama}`),
  };
}

async function bacaInfo<T>(
  folder: string,
  namaFile: string,
  periksa: (isi: string) => HasilPeriksa<T>,
): Promise<HasilPeriksa<T>> {
  try {
    return periksa(await readFile(path.join(folder, namaFile), "utf8"));
  } catch (error) {
    const kode = (error as NodeJS.ErrnoException).code;
    const pesan = kode === "ENOENT" ? `${namaFile} tidak ada` : `${namaFile} tidak bisa dibaca (${kode})`;
    return { valid: false, kesalahan: [pesan] };
  }
}

/** `daftar` berisi nama isian dan nama filenya. */
async function gambarHilang(folder: string, daftar: Record<string, string>): Promise<string[]> {
  const kesalahan: string[] = [];
  for (const [isian, nama] of Object.entries(daftar)) {
    if (!(await fileAda(path.join(folder, nama)))) kesalahan.push(`${isian}: file ${nama} tidak ada`);
  }
  return kesalahan;
}

async function fileAda(lokasi: string): Promise<boolean> {
  try {
    return (await stat(lokasi)).isFile();
  } catch {
    return false;
  }
}
