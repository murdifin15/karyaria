import { useEffect, useState } from "react";

export type Keadaan<T> =
  | { jenis: "memuat" }
  | { jenis: "siap"; data: T }
  | { jenis: "tidak-ada" }
  | { jenis: "gagal" };

/** Mengambil data dari backend. Alamat yang berganti otomatis diambil ulang. */
export function useData<T>(alamat: string): Keadaan<T> {
  const [hasil, setHasil] = useState<{ alamat: string; keadaan: Keadaan<T> } | null>(null);

  useEffect(() => {
    const pembatal = new AbortController();

    async function ambil(): Promise<Keadaan<T>> {
      const respons = await fetch(alamat, { signal: pembatal.signal });
      if (respons.status === 404) return { jenis: "tidak-ada" };
      if (!respons.ok) return { jenis: "gagal" };
      return { jenis: "siap", data: (await respons.json()) as T };
    }

    ambil()
      .catch((): Keadaan<T> => ({ jenis: "gagal" }))
      .then((keadaan) => {
        if (!pembatal.signal.aborted) setHasil({ alamat, keadaan });
      });
    return () => pembatal.abort();
  }, [alamat]);

  // Hasil untuk alamat sebelumnya tidak boleh tampil di halaman yang baru.
  return hasil?.alamat === alamat ? hasil.keadaan : { jenis: "memuat" };
}
