import { useSyncExternalStore } from "react";
import { dariTeks, keTeks, type Riwayat } from "./riwayat.ts";

const KUNCI = "lapakgame:riwayat";

type Keadaan = {
  riwayat: Riwayat;
  /** false bila browser memblokir penyimpanan. Riwayat lalu hanya bertahan sampai halaman ditutup. */
  tersimpan: boolean;
};

/** `ambilStorage` berupa fungsi karena membaca localStorage saja bisa gagal bila diblokir. */
export function buatPenyimpanan(ambilStorage: () => Pick<Storage, "getItem" | "setItem" | "removeItem">) {
  const pendengar = new Set<() => void>();
  let keadaan: Keadaan | null = null;

  function muat(): Keadaan {
    try {
      return { riwayat: dariTeks(ambilStorage().getItem(KUNCI)), tersimpan: true };
    } catch {
      return { riwayat: [], tersimpan: false };
    }
  }

  function pasang(baru: Keadaan) {
    keadaan = baru;
    for (const panggil of pendengar) panggil();
  }

  const ambil = () => (keadaan ??= muat());

  return {
    ambil,

    ubah(ganti: (riwayat: Riwayat) => Riwayat) {
      const riwayat = ganti(ambil().riwayat);
      let tersimpan = true;
      try {
        if (riwayat.length > 0) ambilStorage().setItem(KUNCI, keTeks(riwayat));
        else ambilStorage().removeItem(KUNCI);
      } catch {
        tersimpan = false;
      }
      pasang({ riwayat, tersimpan });
    },

    dengarkan(panggil: () => void) {
      // Browser mengirim peristiwa ini bila tab lain mengubah riwayat.
      const dariTabLain = (event: StorageEvent) => {
        if (event.key === KUNCI || event.key === null) pasang(muat());
      };
      pendengar.add(panggil);
      window.addEventListener("storage", dariTabLain);
      return () => {
        pendengar.delete(panggil);
        window.removeEventListener("storage", dariTabLain);
      };
    },
  };
}

export const penyimpanan = buatPenyimpanan(() => window.localStorage);

/** Riwayat terbaru. Komponen digambar ulang setiap kali isinya berubah. */
export function useRiwayat(): Keadaan {
  return useSyncExternalStore(penyimpanan.dengarkan, penyimpanan.ambil);
}
