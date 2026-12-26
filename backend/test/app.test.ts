import { mkdir, writeFile } from "node:fs/promises";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { describe, expect, it, onTestFinished } from "vitest";
import { buatApp } from "../src/app.ts";
import type { Game } from "../src/game.ts";
import { bacaKatalog } from "../src/katalog.ts";
import { buatFolderGames, pasangGame } from "./bantuan.ts";

/** Menyalakan server sungguhan di port acak dengan satu game terpasang. */
async function nyalakan(folderWeb?: string): Promise<string> {
  const folderGames = await buatFolderGames();
  await pasangGame(folderGames, "injak-petak");
  const { games } = await bacaKatalog(folderGames);
  const server = buatApp({ games, folderGames, folderWeb }).listen(0, "127.0.0.1");
  await new Promise((selesai) => server.once("listening", selesai));
  onTestFinished(() => void server.close());
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

it("GET /api/games mengirim semua game", async () => {
  const respons = await fetch(`${await nyalakan()}/api/games`);
  expect(respons.status).toBe(200);
  expect(await respons.json()).toMatchObject({ games: [{ slug: "injak-petak" }] });
});

it("GET /api/games/:slug mengirim satu game", async () => {
  const respons = await fetch(`${await nyalakan()}/api/games/injak-petak`);
  expect(respons.status).toBe(200);
  expect(await respons.json()).toMatchObject({ slug: "injak-petak", judul: "Injak Petak" });
});

it("GET /api/games/:slug menjawab 404 bila gamenya tidak ada", async () => {
  const respons = await fetch(`${await nyalakan()}/api/games/tidak-ada`);
  expect(respons.status).toBe(404);
  expect(await respons.json()).toEqual({ pesan: "Game tidak ditemukan" });
});

it("alamat di game yang dikirim API bisa dibuka, dengan header CORS", async () => {
  const alamat = await nyalakan();
  const game = (await (await fetch(`${alamat}/api/games/injak-petak`)).json()) as Game;
  const halaman = await fetch(alamat + game.urlMain);
  expect(halaman.status).toBe(200);
  expect(halaman.headers.get("content-type")).toContain("text/html");
  expect(halaman.headers.get("access-control-allow-origin")).toBe("*");
  const sampul = await fetch(alamat + game.urlSampul);
  expect(sampul.headers.get("content-type")).toBe("image/webp");
});

it("file game yang tidak ada dan jalan keluar folder menjawab 404", async () => {
  const alamat = await nyalakan();
  expect((await fetch(`${alamat}/games/injak-petak/tidak-ada.js`)).status).toBe(404);
  expect((await fetch(`${alamat}/games/..%2F..%2Fpackage.json`)).ok).toBe(false);
});

describe("menyajikan hasil build frontend", () => {
  async function nyalakanDenganWeb(): Promise<string> {
    // Berawalan titik, karena Express bisa menganggapnya file tersembunyi.
    const folderWeb = path.join(await buatFolderGames(), ".web");
    await mkdir(path.join(folderWeb, "assets"), { recursive: true });
    await writeFile(path.join(folderWeb, "index.html"), "<!doctype html><title>Web</title>");
    await writeFile(path.join(folderWeb, "assets", "app-123.js"), "1");
    return nyalakan(folderWeb);
  }

  it.each(["/", "/riwayat", "/main/injak-petak", "/apiapa"])("%s mengirim index.html", async (alamat) => {
    const respons = await fetch((await nyalakanDenganWeb()) + alamat);
    expect(respons.status).toBe(200);
    expect(await respons.text()).toContain("<title>Web</title>");
  });

  it.each(["/api/salah", "/games/tidak-ada/index.html", "/assets/lama.js", "/tidak-ada.txt"])(
    "%s tetap 404, bukan index.html",
    async (alamat) => {
      const respons = await fetch((await nyalakanDenganWeb()) + alamat);
      expect(respons.status).toBe(404);
      expect(respons.headers.get("content-type")).toContain("json");
    },
  );

  it("aset disimpan lama, index.html selalu diperiksa ulang", async () => {
    const alamat = await nyalakanDenganWeb();
    const cache = async (jalur: string) => (await fetch(alamat + jalur)).headers.get("cache-control");
    expect(await cache("/assets/app-123.js")).toBe("public, max-age=31536000, immutable");
    expect(await cache("/riwayat")).toBe("public, max-age=0");
  });
});

it("alamat yang rusak dijawab 400 tanpa rincian server", async () => {
  const respons = await fetch(`${await nyalakan()}/api/games/%E0%A4%A`);
  expect(respons.status).toBe(400);
  expect(await respons.json()).toEqual({ pesan: "Permintaan tidak valid" });
});
