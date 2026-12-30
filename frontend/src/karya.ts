// Bentuk data karya ditentukan backend. Hanya tipenya yang diambil, jadi tidak ada
// kode backend yang ikut ke browser.
import type { Karya } from "../../backend/src/karya.ts";

export type { Game } from "../../backend/src/game.ts";
export type { App, Karya, Web } from "../../backend/src/karya.ts";

export type Jenis = Karya["jenis"];

/** Nama yang ditampilkan. Urutannya menjadi urutan di menu, dan kuncinya menjadi alamat halaman. */
export const NAMA_JENIS: Record<Jenis, string> = { game: "Game", web: "Web", app: "App" };

export const SEMUA_JENIS = Object.keys(NAMA_JENIS) as Jenis[];

/** Game langsung dimainkan. Web dan app punya halaman info. */
export function alamatKarya({ jenis, slug }: Pick<Karya, "jenis" | "slug">): string {
  return jenis === "game" ? `/main/${slug}` : `/karya/${slug}`;
}
