import { describe, expect, it } from "vitest";
import { alamatKarya } from "../src/karya.ts";
import { kategoriTerisi, keterangan, saringKarya } from "../src/saring.ts";

const semua = [
  { judul: "Injak Petak", jenis: "game" as const, kategori: "refleks" as const },
  { judul: "Susun Petak", jenis: "game" as const, kategori: "puzzle" as const },
  { judul: "Kamus Kota", jenis: "web" as const },
  { judul: "Catatan Petak", jenis: "app" as const },
];
const judul = (saringan: Parameters<typeof saringKarya>[1]) =>
  saringKarya(semua, saringan).map((karya) => karya.judul);

describe("saringKarya", () => {
  it("mengembalikan semua karya tanpa saringan", () => expect(judul({})).toHaveLength(4));
  it("mencari sebagian judul tanpa membedakan huruf besar", () =>
    expect(judul({ cari: "PETAK" })).toEqual(["Injak Petak", "Susun Petak", "Catatan Petak"]));
  it("mengabaikan spasi berlebih", () => expect(judul({ cari: "  injak   petak " })).toEqual(["Injak Petak"]));
  it("memilih satu jenis", () => {
    expect(judul({ jenis: "web" })).toEqual(["Kamus Kota"]);
    expect(judul({ jenis: "app", cari: "petak" })).toEqual(["Catatan Petak"]);
  });
  it("kategori hanya berlaku untuk game", () =>
    expect(judul({ cari: "petak", kategori: "puzzle" })).toEqual(["Susun Petak"]));
  it("mengembalikan daftar kosong bila tidak ada yang cocok", () => {
    expect(judul({ cari: "catur" })).toEqual([]);
    expect(judul({ kategori: "arkade" })).toEqual([]);
  });
});

it("kategoriTerisi hanya memuat kategori yang punya game, dengan urutan tetap", () => {
  expect(kategoriTerisi(semua)).toEqual(["puzzle", "refleks"]);
});

it("menulis keterangan di bawah judul", () => {
  expect(semua.map(keterangan)).toEqual(["Game refleks", "Game puzzle", "Web", "App"]);
});

it("game langsung dimainkan, web dan app ke halaman info", () => {
  expect(alamatKarya({ jenis: "game", slug: "injak-petak" })).toBe("/main/injak-petak");
  expect(alamatKarya({ jenis: "web", slug: "kamus" })).toBe("/karya/kamus");
  expect(alamatKarya({ jenis: "app", slug: "catatan" })).toBe("/karya/catatan");
});
