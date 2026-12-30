// Isi riwayat dan cara mengubahnya. Tempat menyimpannya ada di penyimpanan.ts.
import type { Game } from "./karya.ts";

export type Catatan = {
  slug: string;
  skorTerbaik: number | null;
  skorTerakhir: number | null;
  /** Waktu ISO. */
  terakhirMain: string;
};

/** Selalu urut dari yang terakhir dimainkan. */
export type Riwayat = readonly Catatan[];

type Urutan = NonNullable<Game["skor"]>["urutan"];

const VERSI = 1;

export function keTeks(riwayat: Riwayat): string {
  return JSON.stringify({ versi: VERSI, catatan: riwayat });
}

/** Membaca isi penyimpanan. Bagian yang rusak dibuang, sisanya tetap dipakai. */
export function dariTeks(teks: string | null): Riwayat {
  if (!teks) return [];
  try {
    const data = JSON.parse(teks) as { versi?: unknown; catatan?: unknown } | null;
    if (data?.versi !== VERSI || !Array.isArray(data.catatan)) return [];
    return urutkan(data.catatan.filter(catatanBenar));
  } catch {
    return [];
  }
}

/** Dicatat saat game dibuka, sehingga game tanpa skor juga masuk riwayat. */
export function catatMain(riwayat: Riwayat, slug: string, waktu: Date): Riwayat {
  return ganti(riwayat, slug, waktu, (lama) => lama);
}

export function catatSkor(
  riwayat: Riwayat,
  slug: string,
  skor: number,
  urutan: Urutan,
  waktu: Date,
): Riwayat {
  return ganti(riwayat, slug, waktu, ({ skorTerbaik }) => ({
    skorTerakhir: skor,
    skorTerbaik:
      skorTerbaik === null
        ? skor
        : urutan === "terendah"
          ? Math.min(skorTerbaik, skor)
          : Math.max(skorTerbaik, skor),
  }));
}

type Skor = Pick<Catatan, "skorTerbaik" | "skorTerakhir">;

function ganti(riwayat: Riwayat, slug: string, waktu: Date, ubah: (lama: Skor) => Skor): Riwayat {
  const { skorTerbaik = null, skorTerakhir = null } = riwayat.find((c) => c.slug === slug) ?? {};
  const baru = { ...ubah({ skorTerbaik, skorTerakhir }), slug, terakhirMain: waktu.toISOString() };
  return urutkan([baru, ...riwayat.filter((c) => c.slug !== slug)]);
}

function urutkan(catatan: Catatan[]): Riwayat {
  return catatan.sort((a, b) => Date.parse(b.terakhirMain) - Date.parse(a.terakhirMain));
}

function catatanBenar(nilai: unknown): nilai is Catatan {
  if (typeof nilai !== "object" || nilai === null) return false;
  const c = nilai as Record<string, unknown>;
  const skorBenar = (skor: unknown) => skor === null || Number.isFinite(skor);
  return (
    typeof c.slug === "string" &&
    skorBenar(c.skorTerbaik) &&
    skorBenar(c.skorTerakhir) &&
    typeof c.terakhirMain === "string" &&
    !Number.isNaN(Date.parse(c.terakhirMain))
  );
}

/** Contoh: "Hari ini, 14.05", "Kemarin, 09.30", atau "3 Des 2026". */
export function tulisWaktu(iso: string, sekarang = new Date()): string {
  const waktu = new Date(iso);
  const kemarin = new Date(sekarang);
  kemarin.setDate(kemarin.getDate() - 1);
  const jam = waktu.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

  if (waktu.toDateString() === sekarang.toDateString()) return `Hari ini, ${jam}`;
  if (waktu.toDateString() === kemarin.toDateString()) return `Kemarin, ${jam}`;
  return waktu.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export function tulisSkor(skor: number, satuan: string): string {
  return `${skor.toLocaleString("id-ID")} ${satuan}`;
}
