import { writeFile } from "node:fs/promises";
import path from "node:path";
import { expect, it } from "vitest";
import { bacaKatalog } from "../src/katalog.ts";
import { buatFolderGames, pasangGame } from "./bantuan.ts";

it("mengembalikan katalog kosong bila belum ada game", async () => {
  const folder = await buatFolderGames();
  await writeFile(path.join(folder, ".gitkeep"), "");
  expect(await bacaKatalog(folder)).toEqual({ games: [], dilewati: [] });
});

it("melengkapi game dengan slug dan alamat filenya", async () => {
  const folder = await buatFolderGames();
  await pasangGame(folder, "injak-petak");
  const { games } = await bacaKatalog(folder);
  expect(games).toHaveLength(1);
  expect(games[0]).toMatchObject({
    slug: "injak-petak",
    judul: "Injak Petak",
    urlSampul: "/games/injak-petak/sampul.webp",
    urlMain: "/games/injak-petak/index.html",
  });
});

it("melewati folder yang salah tanpa menghilangkan game lain", async () => {
  const folder = await buatFolderGames();
  await pasangGame(folder, "bagus");
  await pasangGame(folder, "json-rusak", {}, { "game.json": "{ rusak" });
  await pasangGame(folder, "tanpa-info", {}, { "game.json": null });
  await pasangGame(folder, "tanpa-index", {}, { "index.html": null });
  await pasangGame(folder, "tanpa-sampul", {}, { "sampul.webp": null });
  await pasangGame(folder, "Nama Salah");

  const { games, dilewati } = await bacaKatalog(folder);
  expect(games.map(({ slug }) => slug)).toEqual(["bagus"]);
  const alasan = Object.fromEntries(dilewati.map((d) => [d.folder, d.kesalahan.join("\n")]));
  expect(alasan).toEqual({
    "json-rusak": expect.stringContaining("bukan JSON yang benar"),
    "tanpa-info": "game.json tidak ada",
    "tanpa-index": "index.html tidak ada",
    "tanpa-sampul": "sampul: file sampul.webp tidak ada",
    "Nama Salah": expect.stringContaining("nama folder"),
  });
});

it("mengurutkan dari yang terbaru, lalu menurut abjad", async () => {
  const folder = await buatFolderGames();
  await pasangGame(folder, "a", { judul: "Lama", tanggalRilis: "2025-01-01" });
  await pasangGame(folder, "b", { judul: "Zebra", tanggalRilis: "2026-01-01" });
  await pasangGame(folder, "c", { judul: "Ayam", tanggalRilis: "2026-01-01" });
  const { games } = await bacaKatalog(folder);
  expect(games.map(({ judul }) => judul)).toEqual(["Ayam", "Zebra", "Lama"]);
});
