import { describe, expect, it } from "vitest";
import { periksaInfoGame } from "../src/game.ts";
import { slugValid } from "../src/isian.ts";
import { infoContoh } from "./bantuan.ts";

function kesalahan(isi: string): string {
  const hasil = periksaInfoGame(isi);
  return hasil.valid ? "" : hasil.kesalahan.join("\n");
}
const dengan = (perubahan: object) => JSON.stringify({ ...infoContoh, ...perubahan });

describe("periksaInfoGame", () => {
  it("menerima contoh di PRD", () => {
    expect(periksaInfoGame(JSON.stringify(infoContoh))).toEqual({ valid: true, info: infoContoh });
  });

  it("menerima game tanpa skor dan tanpa kontrol sentuh", () => {
    expect(kesalahan(dengan({ skor: null, kontrol: { keyboard: "Panah", sentuh: null } }))).toBe("");
  });

  it("menerima file yang diawali BOM", () => {
    expect(kesalahan("\uFEFF" + JSON.stringify(infoContoh))).toBe("");
  });

  it("menolak JSON yang rusak", () => {
    expect(kesalahan('{ "judul": ')).toContain("bukan JSON yang benar");
  });

  it.each([
    ["judul", { judul: "  " }],
    ["kategori", { kategori: "balap" }],
    ["rasio", { rasio: "2:1" }],
    ["skor", { skor: undefined }],
    ["skor.urutan", { skor: { urutan: "naik", satuan: "poin" } }],
    ["kontrol.sentuh", { kontrol: { keyboard: "Panah" } }],
    ["tanggalRilis", { tanggalRilis: "26-12-2026" }],
    ["tanggalRilis", { tanggalRilis: "2026-02-30" }],
    ["sampul", { sampul: "../rahasia.webp" }],
    ["sampul", { sampul: "sampul.png" }],
  ])("menyebut %s bila isinya salah: %j", (nama, perubahan) => {
    expect(kesalahan(dengan(perubahan))).toMatch(new RegExp(`^${nama.replace(".", "\\.")}: `));
  });

  it("menolak nama isian yang salah ketik", () => {
    expect(kesalahan(dengan({ katgori: "puzzle" }))).toContain("katgori");
  });

  it("melaporkan semua kesalahan sekaligus", () => {
    const hasil = periksaInfoGame(dengan({ judul: "", rasio: "2:1" }));
    expect(hasil).toMatchObject({ valid: false, kesalahan: { length: 2 } });
  });
});

describe("slugValid", () => {
  it.each(["injak-petak", "2048", "a"])("menerima %s", (slug) => expect(slugValid(slug)).toBe(true));
  it.each(["Injak-Petak", "injak petak", "-injak", "injak--petak", "injak_petak", ""])(
    "menolak '%s'",
    (slug) => expect(slugValid(slug)).toBe(false),
  );
});
