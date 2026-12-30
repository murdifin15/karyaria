import type { AddressInfo } from "node:net";
import { expect, it, onTestFinished } from "vitest";
import { buatApp } from "../src/app.ts";
import { bacaKatalog } from "../src/katalog.ts";
import { buatWorker } from "../src/worker.ts";
import { buatKatalogContoh } from "./bantuan.ts";

/** Meniru Cloudflare: file web selalu dijawab dengan alamat file yang diminta. */
const lingkungan = {
  ASSETS: { fetch: async (permintaan: Request) => new Response(new URL(permintaan.url).pathname) },
};

async function minta(alamat: string, pilihan?: RequestInit) {
  const { karya } = await bacaKatalog(await buatKatalogContoh());
  return buatWorker(karya).fetch(new Request(`https://contoh.test${alamat}`, pilihan), lingkungan);
}

it.each(["/api/karya", "/api/karya/injak-petak", "/api/karya/kamus", "/api/karya/catatan", "/api/karya/tidak-ada"])(
  "%s dijawab sama seperti Express",
  async (alamat) => {
    const folder = await buatKatalogContoh();
    const { karya } = await bacaKatalog(folder);
    const server = buatApp({ karya, ...folder }).listen(0, "127.0.0.1");
    await new Promise((selesai) => server.once("listening", selesai));
    onTestFinished(() => void server.close());
    const { port } = server.address() as AddressInfo;

    const dariExpress = await fetch(`http://127.0.0.1:${port}${alamat}`);
    const dariWorker = await minta(alamat);
    expect(dariWorker.status).toBe(dariExpress.status);
    expect(await dariWorker.json()).toEqual(await dariExpress.json());
  },
);

it.each(["/", "/game", "/riwayat", "/main/injak-petak", "/karya/kamus", "/apiapa"])("%s mengirim index.html", async (alamat) => {
  expect(await (await minta(alamat)).text()).toBe("/index.html");
});

it.each([
  "/api/lain",
  "/games/injak-petak/tidak-ada.js",
  "/karya/kamus/tidak-ada.webp",
  "/assets/tidak-ada.js",
  "/tidak-ada.png",
])("%s dijawab 404 dengan pesan", async (alamat) => {
  const respons = await minta(alamat);
  expect(respons.status).toBe(404);
  expect(await respons.json()).toHaveProperty("pesan");
});

it("menolak selain permintaan baca", async () => {
  expect((await minta("/api/karya", { method: "POST" })).status).toBe(404);
});
