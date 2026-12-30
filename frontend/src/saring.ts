import { NAMA_JENIS, type Game, type Jenis, type Karya } from "./karya.ts";

export type Kategori = Game["kategori"];

/** Nama yang ditampilkan. Urutannya menjadi urutan di halaman Game. */
export const NAMA_KATEGORI: Record<Kategori, string> = {
  arkade: "Arkade",
  puzzle: "Puzzle",
  refleks: "Refleks",
  kuis: "Kuis",
  strategi: "Strategi",
};

/** Cukup judul dan jenisnya, supaya mudah diuji tanpa data lengkap. */
type Bagian = { judul: string } & (Pick<Game, "jenis" | "kategori"> | { jenis: Exclude<Jenis, "game"> });

/** Contoh: "Game arkade", "Web", atau "App". */
export function keterangan(karya: Bagian): string {
  const nama = NAMA_JENIS[karya.jenis];
  return karya.jenis === "game" ? `${nama} ${NAMA_KATEGORI[karya.kategori].toLowerCase()}` : nama;
}

/** Kategori yang benar-benar punya game. */
export function kategoriTerisi(karya: Bagian[]): Kategori[] {
  const semua = Object.keys(NAMA_KATEGORI) as Kategori[];
  return semua.filter((kategori) => karya.some((satu) => punyaKategori(satu, kategori)));
}

type Saringan = { cari?: string; jenis?: Jenis | null; kategori?: Kategori | null };

export function saringKarya<T extends Bagian>(karya: T[], { cari = "", jenis, kategori }: Saringan): T[] {
  const kata = rapikan(cari);
  return karya.filter(
    (satu) =>
      (!jenis || satu.jenis === jenis) &&
      (!kategori || punyaKategori(satu, kategori)) &&
      rapikan(satu.judul).includes(kata),
  );
}

export const semuaGame = (karya: Karya[]) => karya.filter((satu) => satu.jenis === "game");

function punyaKategori(karya: Bagian, kategori: Kategori): boolean {
  return karya.jenis === "game" && karya.kategori === kategori;
}

function rapikan(teks: string): string {
  return teks.trim().replace(/\s+/g, " ").toLocaleLowerCase("id");
}
