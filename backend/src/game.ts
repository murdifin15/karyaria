import * as z from "zod";

z.config(z.locales.id()); // pesan kesalahan berbahasa Indonesia

const teks = z.string().trim().min(1, "tidak boleh kosong");

// Bentuk game.json, sesuai PRD bagian 6.2. strictObject menolak nama isian yang
// tidak dikenal, sehingga salah ketik langsung ketahuan.
const skemaInfoGame = z.strictObject({
  judul: teks,
  deskripsi: teks,
  kategori: z.enum(["arkade", "puzzle", "refleks", "kuis", "strategi"]),
  sampul: z.string().regex(/^[a-z0-9_-]+\.webp$/i, "harus nama file .webp di folder game ini"),
  rasio: z.enum(["16:9", "4:3", "1:1", "9:16"]),
  kontrol: z.strictObject({
    keyboard: teks.nullable(),
    sentuh: teks.nullable(),
  }),
  skor: z
    .strictObject({
      urutan: z.enum(["tertinggi", "terendah"]),
      satuan: teks,
    })
    .nullable(),
  tanggalRilis: z.iso.date("harus tanggal berbentuk TTTT-BB-HH, contoh 2026-12-26"),
});

export type InfoGame = z.infer<typeof skemaInfoGame>;

/** Info game yang dikirim ke frontend. */
export type Game = Omit<InfoGame, "sampul"> & {
  slug: string;
  urlSampul: string;
  urlMain: string;
};

export type HasilPeriksa =
  | { valid: true; info: InfoGame }
  | { valid: false; kesalahan: string[] };

export function slugValid(slug: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);
}

export function periksaInfoGame(isiFile: string): HasilPeriksa {
  let data: unknown;
  try {
    // Sebagian editor Windows menambahkan tanda BOM di awal file.
    data = JSON.parse(isiFile.replace(/^\uFEFF/, ""));
  } catch (error) {
    return { valid: false, kesalahan: [`game.json bukan JSON yang benar: ${(error as Error).message}`] };
  }

  const hasil = skemaInfoGame.safeParse(data);
  if (hasil.success) return { valid: true, info: hasil.data };
  return {
    valid: false,
    kesalahan: hasil.error.issues.map(({ path, message }) =>
      path.length > 0 ? `${path.join(".")}: ${message}` : message,
    ),
  };
}
