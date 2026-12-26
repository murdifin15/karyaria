import { describe, expect, it } from "vitest";
import { kategoriTerisi, saringGames } from "../src/saring.ts";

const games = [
  { judul: "Injak Petak", kategori: "refleks" as const },
  { judul: "Susun Petak", kategori: "puzzle" as const },
  { judul: "Tebak Kota", kategori: "kuis" as const },
];
const judul = (cari: string, kategori: "refleks" | "puzzle" | "arkade" | null = null) =>
  saringGames(games, { cari, kategori }).map((game) => game.judul);

describe("saringGames", () => {
  it("mengembalikan semua game tanpa saringan", () => expect(judul("")).toHaveLength(3));
  it("mencari sebagian judul tanpa membedakan huruf besar", () =>
    expect(judul("PETAK")).toEqual(["Injak Petak", "Susun Petak"]));
  it("mengabaikan spasi berlebih", () => expect(judul("  injak   petak ")).toEqual(["Injak Petak"]));
  it("menggabungkan pencarian dan kategori", () =>
    expect(judul("petak", "puzzle")).toEqual(["Susun Petak"]));
  it("mengembalikan daftar kosong bila tidak ada yang cocok", () => {
    expect(judul("catur")).toEqual([]);
    expect(judul("", "arkade")).toEqual([]);
  });
});

it("kategoriTerisi hanya memuat kategori yang punya game, dengan urutan tetap", () => {
  expect(kategoriTerisi(games)).toEqual(["puzzle", "refleks", "kuis"]);
});
