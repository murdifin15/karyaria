import { useState } from "react";
import { Link, useLocation, useNavigationType, useSearchParams } from "react-router";
import { NAMA_JENIS, type Jenis, type Karya } from "../karya.ts";
import { DaftarKarya } from "../komponen/DaftarKarya.tsx";
import { KatalogKosong } from "../komponen/KatalogKosong.tsx";
import { useDaftarKarya } from "../komponen/Kerangka.tsx";
import { Pesan } from "../komponen/Pesan.tsx";
import { SegeraHadir } from "../komponen/SegeraHadir.tsx";
import { Tombol } from "../komponen/Tombol.tsx";
import { useRiwayat } from "../penyimpanan.ts";
import { kategoriTerisi, NAMA_KATEGORI, saringKarya } from "../saring.ts";
import gaya from "./Katalog.module.css";

/** Di bawah jumlah ini semua karya terlihat sekaligus, jadi kolom pencarian hanya mengganggu. */
const MINIMAL_UNTUK_CARI = 4;

type Props = {
  /** Dikosongkan untuk menampilkan semua jenis. */
  jenis?: Jenis;
};

export function Katalog({ jenis }: Props) {
  const daftar = useDaftarKarya();

  return (
    <>
      <title>{jenis ? `${NAMA_JENIS[jenis]} | Karyaria` : "Karyaria"}</title>
      {daftar.jenis === "memuat" && <p role="status">Mengambil daftar karya...</p>}
      {(daftar.jenis === "gagal" || daftar.jenis === "tidak-ada") && (
        <Pesan
          judul="Daftar karya tidak bisa diambil"
          isi="Periksa koneksi, lalu muat ulang."
          tindakan={
            <Tombol jenis="utama" onClick={() => location.reload()}>
              Muat ulang
            </Tombol>
          }
        />
      )}
      {daftar.jenis === "siap" && <Isi semua={daftar.data.karya} jenis={jenis} />}
    </>
  );
}

function Isi({ semua, jenis }: { semua: Karya[]; jenis?: Jenis }) {
  const saringan = useSaringan();
  const { riwayat } = useRiwayat();
  const diJenisIni = saringKarya(semua, { jenis });

  if (semua.length === 0) return <KatalogKosong />;
  if (jenis && diJenisIni.length === 0) {
    return <SegeraHadir jenis={jenis} adaGame={semua.some((karya) => karya.jenis === "game")} />;
  }

  const bisaCari = semua.length >= MINIMAL_UNTUK_CARI;
  const cari = bisaCari ? saringan.cari : "";
  const pilihan = jenis === "game" ? kategoriTerisi(diJenisIni) : [];
  // Kategori yang salah ketik di URL dianggap tidak ada, bukan membuat katalog kosong.
  const kategori = pilihan.find((nama) => nama === saringan.kategori) ?? null;
  const cocok = saringKarya(diJenisIni, { cari, kategori });

  let status = "";
  if (cari.trim() || kategori) status = cocok.length > 0 ? `${cocok.length} karya cocok` : "Tidak ada karya yang cocok";

  return (
    <>
      <div className={gaya.pembuka}>
        <div>
          <h1>{jenis ? NAMA_JENIS[jenis] : "Semua karya"}</h1>
          {!jenis && <p className={gaya.sambutan}>Kumpulan karya digital yang bisa langsung kamu coba.</p>}
        </div>
        {bisaCari && (
          <search>
            <input
              className={gaya.cari}
              type="search"
              aria-label="Cari karya"
              placeholder="Cari karya"
              autoComplete="off"
              enterKeyHint="search"
              value={cari}
              onChange={(event) => saringan.setCari(event.target.value)}
            />
          </search>
        )}
      </div>
      {pilihan.length >= 2 && (
        <ul className={gaya.kategori} aria-label="Kategori game">
          {[null, ...pilihan].map((nama) => (
            <li key={nama ?? "semua"}>
              <Link to={nama ? `/game?kategori=${nama}` : "/game"} aria-current={nama === kategori ? "true" : undefined}>
                {nama ? NAMA_KATEGORI[nama] : "Semua game"}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="tak-terlihat" role="status">
        {status}
      </p>

      {cocok.length === 0 ? (
        <div className={gaya.tidakAda}>
          <p>Tidak ada karya bernama "{cari.trim()}". Coba kata lain atau lihat semua karya.</p>
          <Tombol onClick={saringan.hapus}>Lihat semua karya</Tombol>
        </div>
      ) : (
        <DaftarKarya karya={cocok} jumlahSemua={semua.length} terakhirMain={riwayat[0]?.slug} />
      )}
    </>
  );
}

/** Menyimpan pencarian dan kategori di URL, sehingga bisa dibagikan dan tombol kembali bekerja. */
function useSaringan() {
  const [parameter, setParameter] = useSearchParams();
  const kategori = parameter.get("kategori");
  const cariDiUrl = parameter.get("cari") ?? "";

  // Ketikan disimpan sendiri supaya kolomnya tidak menunggu URL. Ketikan mengganti URL
  // (REPLACE), jadi perpindahan jenis lain berarti URL yang menentukan isinya.
  const [cari, setTeks] = useState(cariDiUrl);
  const { key } = useLocation();
  const jenisPindah = useNavigationType();
  const [keyTerakhir, setKeyTerakhir] = useState(key);
  if (key !== keyTerakhir) {
    setKeyTerakhir(key);
    if (jenisPindah !== "REPLACE") setTeks(cariDiUrl);
  }

  function tulisUrl(cariBaru: string, kategoriBaru: string | null, replace: boolean) {
    const baru = new URLSearchParams();
    if (kategoriBaru) baru.set("kategori", kategoriBaru);
    if (cariBaru.trim()) baru.set("cari", cariBaru.trim());
    setParameter(baru, { replace, preventScrollReset: true });
  }

  return {
    cari,
    kategori,
    setCari(teks: string) {
      setTeks(teks);
      tulisUrl(teks, kategori, true);
    },
    hapus: () => tulisUrl("", null, false),
  };
}
