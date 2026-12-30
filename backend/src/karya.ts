import * as z from "zod";
import type { Game } from "./game.ts";
import { alamatWeb, gambar, periksaIsian, tanggal, teks } from "./isian.ts";

// Bentuk karya.json untuk web dan app, sesuai PRD bagian 6.5.
const dasar = {
  judul: teks,
  deskripsi: teks,
  penjelasan: teks,
  sampul: gambar,
  gambar: z.array(gambar).max(4, "paling banyak empat gambar"),
  tanggalRilis: tanggal,
};

const skemaWeb = z.strictObject({ jenis: z.literal("web"), ...dasar, tautan: alamatWeb });
const skemaApp = z.strictObject({
  jenis: z.literal("app"),
  ...dasar,
  unduhan: z.strictObject({
    alamat: alamatWeb,
    versi: teks,
    ukuran: teks,
    androidMinimal: teks,
  }),
});
const skemaInfoKarya = z.discriminatedUnion("jenis", [skemaWeb, skemaApp], 'harus "web" atau "app"');

export type InfoKarya = z.infer<typeof skemaInfoKarya>;

type Dikirim<T> = Omit<T, "sampul" | "gambar"> & { slug: string; urlSampul: string; urlGambar: string[] };
export type Web = Dikirim<z.infer<typeof skemaWeb>>;
export type App = Dikirim<z.infer<typeof skemaApp>>;

/** Semua yang tampil di katalog. */
export type Karya = Game | Web | App;

export const periksaInfoKarya = (isiFile: string) => periksaIsian(isiFile, "karya.json", skemaInfoKarya);
