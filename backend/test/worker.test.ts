import { expect, it } from "vitest";
import { bacaKatalog } from "../src/katalog.ts";
import { buatWorker } from "../src/worker.ts";
import { buatFolderGames, pasangGame } from "./bantuan.ts";

/** Meniru Cloudflare: file web selalu dijawab dengan alamat file yang diminta. */
const lingkungan = {
  ASSETS: { fetch: async (permintaan: Request) => new Response(new URL(permintaan.url).pathname) },
};

async function minta(alamat: string, pilihan?: RequestInit) {
  const folder = await buatFolderGames();
  await pasangGame(folder, "injak-petak");
  const { games } = await bacaKatalog(folder);
  return buatWorker(games).fetch(new Request(`https://contoh.test${alamat}`, pilihan), lingkungan);
}

it("mengirim daftar game", async () => {
  const respons = await minta("/api/games");
  expect(await respons.json()).toMatchObject({ games: [{ slug: "injak-petak" }] });
});

it("mengirim info satu game", async () => {
  const respons = await minta("/api/games/injak-petak");
  expect(await respons.json()).toMatchObject({ slug: "injak-petak", judul: "Injak Petak" });
});

it.each(["/", "/riwayat", "/main/injak-petak", "/apiapa"])("%s mengirim index.html", async (alamat) => {
  expect(await (await minta(alamat)).text()).toBe("/index.html");
});

it.each([
  "/api/games/tidak-ada",
  "/api/lain",
  "/games/injak-petak/tidak-ada.js",
  "/assets/tidak-ada.js",
  "/tidak-ada.png",
])("%s dijawab 404 dengan pesan", async (alamat) => {
  const respons = await minta(alamat);
  expect(respons.status).toBe(404);
  expect(await respons.json()).toHaveProperty("pesan");
});

it("menolak selain permintaan baca", async () => {
  expect((await minta("/api/games", { method: "POST" })).status).toBe(404);
});
