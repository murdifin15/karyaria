import { describe, expect, it, vi } from "vitest";
import { bacaPesan, sambungkanGame } from "../src/penghubung-game.ts";

const pesan = (jenis: string, data: unknown = {}) => ({
  sumber: "lapakgame",
  versi: 1,
  jenis,
  data,
});

describe("bacaPesan", () => {
  it("mengenali siap dan selesai", () => {
    expect(bacaPesan(pesan("siap"))).toEqual({ jenis: "siap" });
    expect(bacaPesan(pesan("selesai", { skor: 12 }))).toEqual({ jenis: "selesai", skor: 12 });
    expect(bacaPesan(pesan("selesai", { skor: 0 }))).toEqual({ jenis: "selesai", skor: 0 });
  });

  it.each([
    ["bukan objek", "siap"],
    ["null", null],
    ["sumber lain", { ...pesan("siap"), sumber: "react-devtools" }],
    ["versi lain", { ...pesan("siap"), versi: 2 }],
    ["jenis tidak dikenal", pesan("hapus-semua")],
    ["selesai tanpa data", pesan("selesai", null)],
    ["selesai tanpa skor", pesan("selesai")],
    ["skor berupa teks", pesan("selesai", { skor: "12" })],
    ["skor NaN", pesan("selesai", { skor: NaN })],
    ["skor tak hingga", pesan("selesai", { skor: Infinity })],
  ])("menolak %s", (_nama, data) => expect(bacaPesan(data)).toBeNull());
});

describe("sambungkanGame", () => {
  function siapkan(skorTerbaik: number | null = null) {
    const jendela = new EventTarget();
    const jendelaGame = { postMessage: vi.fn() };
    const saatSiap = vi.fn();
    const saatSelesai = vi.fn();
    const putuskan = sambungkanGame({
      iframe: { contentWindow: jendelaGame as unknown as Window },
      ambilSkorTerbaik: () => skorTerbaik,
      saatSiap,
      saatSelesai,
      jendela: jendela as unknown as Window,
    });
    const kirim = (data: unknown, source: unknown = jendelaGame) =>
      jendela.dispatchEvent(Object.assign(new Event("message"), { data, source }));
    return { jendelaGame, saatSiap, saatSelesai, putuskan, kirim };
  }

  it("membalas siap dengan mulai dan skor terbaik", () => {
    const { jendelaGame, saatSiap, kirim } = siapkan(42);
    kirim(pesan("siap"));
    expect(jendelaGame.postMessage).toHaveBeenCalledExactlyOnceWith(
      pesan("mulai", { skorTerbaik: 42 }),
      "*",
    );
    expect(saatSiap).toHaveBeenCalledOnce();
  });

  it("meneruskan skor akhir", () => {
    const { saatSelesai, kirim } = siapkan();
    kirim(pesan("selesai", { skor: 7 }));
    expect(saatSelesai).toHaveBeenCalledExactlyOnceWith(7);
  });

  it("mengabaikan pesan benar dari pengirim lain", () => {
    const { jendelaGame, saatSelesai, kirim } = siapkan();
    kirim(pesan("selesai", { skor: 999 }), { postMessage: vi.fn() });
    kirim(pesan("siap"), null);
    expect(saatSelesai).not.toHaveBeenCalled();
    expect(jendelaGame.postMessage).not.toHaveBeenCalled();
  });

  it("berhenti mendengarkan setelah diputus", () => {
    const { saatSelesai, putuskan, kirim } = siapkan();
    putuskan();
    kirim(pesan("selesai", { skor: 7 }));
    expect(saatSelesai).not.toHaveBeenCalled();
  });
});
