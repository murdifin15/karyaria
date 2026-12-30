import { expect, it } from "vitest";
import { periksaInfoKarya } from "../src/karya.ts";
import { appContoh, webContoh } from "./bantuan.ts";

function kesalahan(info: object): string {
  const hasil = periksaInfoKarya(JSON.stringify(info));
  return hasil.valid ? "" : hasil.kesalahan.join("\n");
}

it("menerima web dan app yang benar", () => {
  expect(periksaInfoKarya(JSON.stringify(webContoh))).toEqual({ valid: true, info: webContoh });
  expect(periksaInfoKarya(JSON.stringify(appContoh))).toEqual({ valid: true, info: appContoh });
});

it.each([
  ["jenis", { ...webContoh, jenis: "video" }],
  ["judul", { ...webContoh, judul: " " }],
  ["tautan", { ...webContoh, tautan: "http://kamus.example.com" }],
  ["tautan", { ...webContoh, tautan: "javascript:alert(1)" }],
  ["tautan", { ...webContoh, tautan: "kamus.example.com" }],
  ["tautan", { ...webContoh, tautan: undefined }],
  ["gambar", { ...webContoh, gambar: ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp"] }],
  ["gambar.0", { ...webContoh, gambar: ["../rahasia.webp"] }],
  ["unduhan", { ...appContoh, unduhan: undefined }],
  ["unduhan.alamat", { ...appContoh, unduhan: { ...appContoh.unduhan, alamat: "app.apk" } }],
])("menyebut %s bila isinya salah", (nama, info) => {
  expect(kesalahan(info)).toMatch(new RegExp(`^${nama.replace(".", "\\.")}: `));
});

it("menolak isian milik jenis lain", () => {
  expect(kesalahan({ ...webContoh, unduhan: appContoh.unduhan })).toContain("unduhan");
});
