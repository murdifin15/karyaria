import { describe, expect, it, vi } from "vitest";
import { buatPenyimpanan } from "../src/penyimpanan.ts";
import { catatMain, catatSkor, dariTeks, keTeks, tulisWaktu, type Riwayat } from "../src/riwayat.ts";

const jam = (n: number) => new Date(2026, 11, 26, n);
const skor = (riwayat: Riwayat, nilai: number, urutan: "tertinggi" | "terendah" = "tertinggi") =>
  catatSkor(riwayat, "a", nilai, urutan, jam(10));

describe("catatSkor", () => {
  it("menyimpan skor pertama sebagai terbaik dan terakhir", () => {
    expect(skor([], 5)[0]).toMatchObject({ skorTerbaik: 5, skorTerakhir: 5 });
  });
  it("skor 0 tetap tercatat", () => {
    expect(skor([], 0)[0]).toMatchObject({ skorTerbaik: 0, skorTerakhir: 0 });
  });
  it("urutan tertinggi mempertahankan angka terbesar", () => {
    expect(skor(skor([], 9), 4)[0]).toMatchObject({ skorTerbaik: 9, skorTerakhir: 4 });
  });
  it("urutan terendah mempertahankan angka terkecil", () => {
    expect(skor(skor([], 9, "terendah"), 4, "terendah")[0]).toMatchObject({ skorTerbaik: 4 });
    expect(skor(skor([], 4, "terendah"), 9, "terendah")[0]).toMatchObject({ skorTerbaik: 4 });
  });
});

describe("catatMain", () => {
  it("mencatat game tanpa skor", () => {
    expect(catatMain([], "a", jam(9))).toEqual([
      { slug: "a", skorTerbaik: null, skorTerakhir: null, terakhirMain: jam(9).toISOString() },
    ]);
  });
  it("tidak menghapus skor lama", () => {
    expect(catatMain(skor([], 5), "a", jam(11))[0]).toMatchObject({ skorTerbaik: 5 });
  });
  it("menaruh game yang terakhir dimainkan paling depan", () => {
    const riwayat = catatMain(catatMain(catatMain([], "a", jam(8)), "b", jam(9)), "a", jam(10));
    expect(riwayat.map((c) => c.slug)).toEqual(["a", "b"]);
  });
});

describe("dariTeks", () => {
  it("mengembalikan isi yang sama setelah disimpan", () => {
    const riwayat = catatMain(skor([], 5), "b", jam(11));
    expect(dariTeks(keTeks(riwayat))).toEqual(riwayat);
  });
  it.each([null, "", "{rusak", "null", "[]", '{"versi":2,"catatan":[]}', '{"versi":1,"catatan":{}}'])(
    "menganggap %j kosong",
    (teks) => expect(dariTeks(teks)).toEqual([]),
  );
  it("hanya membuang catatan yang rusak", () => {
    const [bagus] = skor([], 5);
    const catatan = [null, { slug: "x" }, { ...bagus, skorTerbaik: "5" }, { ...bagus, terakhirMain: "kapan" }, bagus];
    expect(dariTeks(JSON.stringify({ versi: 1, catatan }))).toEqual([bagus]);
  });
});

describe("tulisWaktu", () => {
  const sekarang = new Date(2027, 0, 1, 20, 0);
  it.each([
    [new Date(2027, 0, 1, 9, 5), "Hari ini, 09.05"],
    [new Date(2026, 11, 31, 23, 40), "Kemarin, 23.40"],
    [new Date(2026, 11, 3, 8, 0), "3 Des 2026"],
  ])("%s", (waktu, hasil) => expect(tulisWaktu(waktu.toISOString(), sekarang)).toBe(hasil));
});

describe("buatPenyimpanan", () => {
  function storagePalsu() {
    const isi = new Map<string, string>();
    return {
      isi,
      getItem: (kunci: string) => isi.get(kunci) ?? null,
      setItem: (kunci: string, nilai: string) => void isi.set(kunci, nilai),
      removeItem: (kunci: string) => void isi.delete(kunci),
    };
  }

  it("riwayat tetap ada saat halaman dibuka lagi", () => {
    const storage = storagePalsu();
    buatPenyimpanan(() => storage).ubah((r) => skor(r, 7));
    const { riwayat, tersimpan } = buatPenyimpanan(() => storage).ambil();
    expect(riwayat[0]).toMatchObject({ slug: "a", skorTerbaik: 7 });
    expect(tersimpan).toBe(true);
  });

  it("menghapus kuncinya saat riwayat dikosongkan", () => {
    const storage = storagePalsu();
    const penyimpanan = buatPenyimpanan(() => storage);
    penyimpanan.ubah((r) => skor(r, 7));
    penyimpanan.ubah(() => []);
    expect(storage.isi.size).toBe(0);
  });

  it("tetap berjalan di memori saat localStorage diblokir", () => {
    const penyimpanan = buatPenyimpanan(() => {
      throw new DOMException("diblokir", "SecurityError");
    });
    expect(penyimpanan.ambil()).toEqual({ riwayat: [], tersimpan: false });
    penyimpanan.ubah((r) => skor(r, 7));
    expect(penyimpanan.ambil()).toMatchObject({ riwayat: [{ skorTerbaik: 7 }], tersimpan: false });
  });

  it("tetap berjalan saat ruang penyimpanan penuh", () => {
    const storage = { ...storagePalsu(), setItem: vi.fn(() => { throw new Error("penuh"); }) };
    const penyimpanan = buatPenyimpanan(() => storage);
    penyimpanan.ubah((r) => skor(r, 7));
    expect(penyimpanan.ambil()).toMatchObject({ riwayat: [{ skorTerbaik: 7 }], tersimpan: false });
  });
});
