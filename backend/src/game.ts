import * as z from "zod";
import { gambar, periksaIsian, tanggal, teks } from "./isian.ts";

// Bentuk game.json, sesuai PRD bagian 6.2. strictObject menolak nama isian yang
// tidak dikenal, sehingga salah ketik langsung ketahuan.
const skemaInfoGame = z.strictObject({
  judul: teks,
  deskripsi: teks,
  kategori: z.enum(["arkade", "puzzle", "refleks", "kuis", "strategi"]),
  sampul: gambar,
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
  tanggalRilis: tanggal,
});

export type InfoGame = z.infer<typeof skemaInfoGame>;

/** Info game yang dikirim ke frontend. `jenis` diisi platform, bukan ditulis di game.json. */
export type Game = Omit<InfoGame, "sampul"> & {
  jenis: "game";
  slug: string;
  urlSampul: string;
  urlMain: string;
};

export const periksaInfoGame = (isiFile: string) => periksaIsian(isiFile, "game.json", skemaInfoGame);
