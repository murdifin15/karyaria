import { useState } from "react";
import { useLocation, useNavigationType, useSearchParams } from "react-router";
import type { Game } from "../game.ts";
import { DaftarSampul } from "../komponen/DaftarSampul.tsx";
import { KatalogKosong } from "../komponen/KatalogKosong.tsx";
import { useDaftarGame } from "../komponen/Kerangka.tsx";
import { Pesan } from "../komponen/Pesan.tsx";
import { Tombol } from "../komponen/Tombol.tsx";
import { useRiwayat } from "../penyimpanan.ts";
import { kategoriTerisi, NAMA_KATEGORI, saringGames } from "../saring.ts";
import gaya from "./Katalog.module.css";

export function Katalog() {
  const games = useDaftarGame();

  return (
    <>
      <title>Lapakgame</title>
      {games.jenis === "memuat" && <p role="status">Mengambil daftar game...</p>}
      {(games.jenis === "gagal" || games.jenis === "tidak-ada") && (
        <Pesan
          judul="Daftar game tidak bisa diambil"
          isi="Periksa koneksi, lalu muat ulang."
          tindakan={
            <Tombol jenis="utama" onClick={() => location.reload()}>
              Muat ulang
            </Tombol>
          }
        />
      )}
      {games.jenis === "siap" &&
        (games.data.games.length > 0 ? <Isi games={games.data.games} /> : <KatalogKosong />)}
    </>
  );
}

function Isi({ games }: { games: Game[] }) {
  const { cari, setCari, kategori: kategoriDiUrl, hapusSaringan } = useSaringan();
  const { riwayat } = useRiwayat();
  // Kategori yang salah ketik di URL dianggap tidak ada, bukan membuat katalog kosong.
  const kategori = kategoriTerisi(games).find((nama) => nama === kategoriDiUrl) ?? null;
  const cocok = saringGames(games, { cari, kategori });
  const disaring = cari.trim() !== "" || kategori !== null;

  let status = "";
  if (disaring) status = cocok.length > 0 ? `${cocok.length} game cocok` : "Tidak ada game yang cocok";

  return (
    <>
      <div className={gaya.pembuka}>
        <h1>{kategori ? NAMA_KATEGORI[kategori] : "Semua game"}</h1>
        <search>
          <input
            className={gaya.cari}
            type="search"
            aria-label="Cari game"
            placeholder="Cari game"
            autoComplete="off"
            enterKeyHint="search"
            value={cari}
            onChange={(event) => setCari(event.target.value)}
          />
        </search>
      </div>
      <p className="tak-terlihat" role="status">
        {status}
      </p>

      {cocok.length === 0 ? (
        <div className={gaya.tidakAda}>
          <p>
            Tidak ada game bernama "{cari.trim()}"
            {kategori && ` di kategori ${NAMA_KATEGORI[kategori]}`}. Coba kata lain atau lihat semua
            game.
          </p>
          <Tombol onClick={hapusSaringan}>Lihat semua game</Tombol>
        </div>
      ) : (
        <DaftarSampul games={cocok} jumlahSemua={games.length} terakhirMain={riwayat[0]?.slug} />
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
    hapusSaringan() {
      tulisUrl("", null, false);
    },
  };
}
