import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { describe, expect, it, onTestFinished } from "vitest";
import { buatApp } from "../src/app.ts";
import { kumpulkan } from "../src/kumpulkan.ts";
import { ALAMAT_HALAMAN } from "../src/rute.ts";
import { buatFolder, buatKatalogContoh } from "./bantuan.ts";

async function kumpulkanContoh() {
  const folder = await buatKatalogContoh();
  const folderWeb = await buatFolder();
  await writeFile(path.join(folderWeb, "index.html"), "halaman");
  const tujuan = await buatFolder();
  await writeFile(path.join(tujuan, "sisa-lama.txt"), "lama");
  const { karya } = await kumpulkan({ ...folder, folderWeb, tujuan });
  return { folder, tujuan, karya };
}

describe("kumpulkan", () => {
  it("menyalin situs, game, dan gambar karya, lalu membuang sisa lama", async () => {
    const { tujuan } = await kumpulkanContoh();
    for (const file of ["index.html", "games/injak-petak/index.html", "karya/kamus/sampul.webp"]) {
      expect(existsSync(path.join(tujuan, file)), file).toBe(true);
    }
    expect(existsSync(path.join(tujuan, "sisa-lama.txt"))).toBe(false);
  });

  it("menulis data yang sama dengan jawaban Express", async () => {
    const { folder, tujuan, karya } = await kumpulkanContoh();
    const server = buatApp({ karya, ...folder }).listen(0, "127.0.0.1");
    await new Promise((selesai) => server.once("listening", selesai));
    onTestFinished(() => void server.close());
    const { port } = server.address() as AddressInfo;

    for (const alamat of ["karya", "karya/injak-petak", "karya/kamus", "karya/catatan"]) {
      const dariExpress = await (await fetch(`http://127.0.0.1:${port}/api/${alamat}`)).json();
      const dariFile = JSON.parse(await readFile(path.join(tujuan, "data", `${alamat}.json`), "utf8"));
      expect(dariFile, alamat).toEqual(dariExpress);
    }
  });
});

it("vercel.json mengirim index.html untuk alamat halaman yang sama dengan Express", async () => {
  const isi = await readFile(path.join(import.meta.dirname, "..", "..", "vercel.json"), "utf8");
  const { rewrites } = JSON.parse(isi) as { rewrites: { source: string; destination: string }[] };
  const halaman = rewrites.find(({ destination }) => destination === "/index.html");
  expect(new RegExp(`^${halaman?.source}$`).source).toBe(ALAMAT_HALAMAN.source);
});
