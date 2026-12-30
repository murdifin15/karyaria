import { Pesan } from "../komponen/Pesan.tsx";
import { TautanTombol } from "../komponen/Tombol.tsx";

export function TidakDitemukan() {
  return (
    <>
      <title>Halaman tidak ditemukan | Karyaria</title>
      <Pesan
        judul="Halaman tidak ditemukan"
        isi="Mungkin alamatnya salah ketik."
        tindakan={
          <TautanTombol jenis="utama" to="/">
            Lihat semua karya
          </TautanTombol>
        }
      />
    </>
  );
}
