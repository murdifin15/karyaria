// Bagian pemeriksa yang dipakai bersama oleh game.json dan karya.json.
import * as z from "zod";

z.config(z.locales.id()); // pesan kesalahan berbahasa Indonesia

export const teks = z.string().trim().min(1, "tidak boleh kosong");
export const gambar = z
  .string()
  .regex(/^[a-z0-9_-]+\.webp$/i, "harus nama file .webp di folder karya ini");
export const tanggal = z.iso.date("harus tanggal berbentuk TTTT-BB-HH, contoh 2026-12-26");
export const alamatWeb = z.url({
  protocol: /^https$/,
  hostname: z.regexes.domain,
  error: "harus alamat lengkap berawalan https://",
});

export type HasilPeriksa<T> = { valid: true; info: T } | { valid: false; kesalahan: string[] };

export function slugValid(slug: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);
}

export function periksaIsian<T>(isiFile: string, namaFile: string, skema: z.ZodType<T>): HasilPeriksa<T> {
  let data: unknown;
  try {
    // Sebagian editor Windows menambahkan tanda BOM di awal file.
    data = JSON.parse(isiFile.replace(/^\uFEFF/, ""));
  } catch (error) {
    return { valid: false, kesalahan: [`${namaFile} bukan JSON yang benar: ${(error as Error).message}`] };
  }

  const hasil = skema.safeParse(data);
  if (hasil.success) return { valid: true, info: hasil.data };
  return {
    valid: false,
    kesalahan: hasil.error.issues.map(({ path, message }) =>
      path.length > 0 ? `${path.join(".")}: ${message}` : message,
    ),
  };
}
