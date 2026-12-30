import { writeFile } from "node:fs/promises";
import path from "node:path";
import { expect, it } from "vitest";
import { bacaKatalog } from "../src/katalog.ts";
import { appContoh, buatFolder, pasangGame, pasangKarya, webContoh } from "./bantuan.ts";

const buatDuaFolder = async () => ({ folderGames: await buatFolder(), folderKarya: await buatFolder() });

it("mengembalikan katalog kosong bila belum ada karya", async () => {
  const folder = await buatDuaFolder();
  await writeFile(path.join(folder.folderGames, ".gitkeep"), "");
  expect(await bacaKatalog(folder)).toEqual({ karya: [], dilewati: [] });
});

it("melengkapi game dengan slug dan alamat filenya", async () => {
  const folder = await buatDuaFolder();
  await pasangGame(folder.folderGames, "injak-petak");
  const { karya } = await bacaKatalog(folder);
  expect(karya).toHaveLength(1);
  expect(karya[0]).toMatchObject({
    jenis: "game",
    slug: "injak-petak",
    judul: "Injak Petak",
    urlSampul: "/games/injak-petak/sampul.webp",
    urlMain: "/games/injak-petak/index.html",
  });
});

it("melewati folder yang salah tanpa menghilangkan game lain", async () => {
  const folder = await buatDuaFolder();
  await pasangGame(folder.folderGames, "bagus");
  await pasangGame(folder.folderGames, "json-rusak", {}, { "game.json": "{ rusak" });
  await pasangGame(folder.folderGames, "tanpa-info", {}, { "game.json": null });
  await pasangGame(folder.folderGames, "tanpa-index", {}, { "index.html": null });
  await pasangGame(folder.folderGames, "tanpa-sampul", {}, { "sampul.webp": null });
  await pasangGame(folder.folderGames, "Nama Salah");

  const { karya, dilewati } = await bacaKatalog(folder);
  expect(karya.map(({ slug }) => slug)).toEqual(["bagus"]);
  const alasan = Object.fromEntries(dilewati.map((d) => [d.folder, d.kesalahan.join("\n")]));
  expect(alasan).toEqual({
    "games/json-rusak": expect.stringContaining("bukan JSON yang benar"),
    "games/tanpa-info": "game.json tidak ada",
    "games/tanpa-index": "index.html tidak ada",
    "games/tanpa-sampul": "sampul: file sampul.webp tidak ada",
    "games/Nama Salah": expect.stringContaining("nama folder"),
  });
});

it("mengurutkan dari yang terbaru, lalu menurut abjad", async () => {
  const folder = await buatDuaFolder();
  await pasangGame(folder.folderGames, "a", { judul: "Lama", tanggalRilis: "2025-01-01" });
  await pasangGame(folder.folderGames, "b", { judul: "Zebra", tanggalRilis: "2026-01-01" });
  await pasangGame(folder.folderGames, "c", { judul: "Ayam", tanggalRilis: "2026-01-01" });
  const { karya } = await bacaKatalog(folder);
  expect(karya.map(({ judul }) => judul)).toEqual(["Ayam", "Zebra", "Lama"]);
});

it("menggabungkan game dengan web dan app", async () => {
  const folder = await buatDuaFolder();
  await pasangGame(folder.folderGames, "injak-petak");
  await pasangKarya(folder.folderKarya, "kamus");
  await pasangKarya(folder.folderKarya, "catatan", appContoh);

  const { karya, dilewati } = await bacaKatalog(folder);
  expect(dilewati).toEqual([]);
  expect(karya.map(({ jenis, slug }) => `${jenis} ${slug}`)).toEqual([
    "game injak-petak",
    "web kamus",
    "app catatan",
  ]);
  expect(karya[2]).toMatchObject({
    urlSampul: "/karya/catatan/sampul.webp",
    urlGambar: ["/karya/catatan/layar-1.webp"],
    unduhan: appContoh.unduhan,
  });
});

it("melewati web dan app yang salah tanpa menghilangkan yang lain", async () => {
  const folder = await buatDuaFolder();
  await pasangGame(folder.folderGames, "injak-petak");
  await pasangKarya(folder.folderKarya, "kamus");
  await pasangKarya(folder.folderKarya, "injak-petak");
  await pasangKarya(folder.folderKarya, "rusak", {}, { "karya.json": "{ rusak" });
  await pasangKarya(folder.folderKarya, "tanpa-info", {}, { "karya.json": null });
  await pasangKarya(folder.folderKarya, "tanpa-gambar", { ...webContoh, gambar: ["a.webp"] });

  const { karya, dilewati } = await bacaKatalog(folder);
  expect(karya.map(({ slug }) => slug)).toEqual(["injak-petak", "kamus"]);
  expect(Object.fromEntries(dilewati.map((d) => [d.folder, d.kesalahan.join("\n")]))).toEqual({
    "karya/injak-petak": expect.stringContaining("sudah dipakai"),
    "karya/rusak": expect.stringContaining("karya.json bukan JSON yang benar"),
    "karya/tanpa-info": "karya.json tidak ada",
    "karya/tanpa-gambar": "gambar.0: file a.webp tidak ada",
  });
});
