import { useRef, useState } from "react";
import { Link } from "react-router";
import type { Game } from "../karya.ts";
import { useDaftarKarya } from "../komponen/Kerangka.tsx";
import { Pesan } from "../komponen/Pesan.tsx";
import { TautanTombol, Tombol } from "../komponen/Tombol.tsx";
import { siapkanLayar } from "../layar-penuh.ts";
import { penyimpanan, useRiwayat } from "../penyimpanan.ts";
import { tulisSkor, tulisWaktu, type Catatan } from "../riwayat.ts";
import { semuaGame } from "../saring.ts";
import gaya from "./Riwayat.module.css";

export function Riwayat() {
  const { riwayat, tersimpan } = useRiwayat();
  const daftar = useDaftarKarya();
  const games = daftar.jenis === "siap" ? semuaGame(daftar.data.karya) : [];
  const judulRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [baruDihapus, setBaruDihapus] = useState(false);

  const dihapus = baruDihapus && riwayat.length === 0;
  // Riwayat bisa hanya berisi game yang sudah dicopot dari katalog. Tidak ada yang bisa ditampilkan.
  const kosong =
    riwayat.length === 0 ||
    (daftar.jenis === "siap" &&
      !riwayat.some((catatan) => games.some(({ slug }) => slug === catatan.slug)));

  function hapus() {
    penyimpanan.ubah(() => []);
    setBaruDihapus(true);
    dialogRef.current?.close();
    // Tombol pembuka dialog sudah hilang, jadi fokus dipindah ke judul halaman.
    judulRef.current?.focus();
  }

  return (
    <div className={gaya.halaman}>
      <title>Riwayat main | Karyaria</title>
      <h1 ref={judulRef} tabIndex={-1}>
        Riwayat main
      </h1>
      <p role="status" className={dihapus ? undefined : "tak-terlihat"}>
        {dihapus && "Riwayat dihapus"}
      </p>

      {kosong ? (
        <>
          <p>Belum ada riwayat. Mainkan satu game dan skornya muncul di sini.</p>
          <TautanTombol jenis="utama" to="/game">
            Lihat game
          </TautanTombol>
        </>
      ) : (
        <>
          <p>
            {tersimpan
              ? "Skor dan riwayat hanya tersimpan di browser ini, di perangkat ini."
              : "Browser ini memblokir penyimpanan, jadi riwayat hilang saat halaman ditutup."}
          </p>
          {daftar.jenis === "memuat" && <p>Mengambil daftar karya...</p>}
          {daftar.jenis === "siap" && <Daftar riwayat={riwayat} games={games} />}
          {(daftar.jenis === "gagal" || daftar.jenis === "tidak-ada") && (
            <Pesan
              tingkat={2}
              judul="Daftar karya tidak bisa diambil"
              isi="Riwayatmu masih tersimpan. Periksa koneksi, lalu muat ulang."
              tindakan={
                <Tombol jenis="utama" onClick={() => location.reload()}>
                  Muat ulang
                </Tombol>
              }
            />
          )}
          <Tombol onClick={() => dialogRef.current?.showModal()}>Hapus riwayat</Tombol>
        </>
      )}

      <dialog ref={dialogRef} className={`panel ${gaya.dialog}`} aria-labelledby="judul-hapus">
        <h2 id="judul-hapus">Hapus semua riwayat dan skor di perangkat ini?</h2>
        <p>Tidak bisa dibatalkan.</p>
        <div className={gaya.pilihan}>
          {/* Batal lebih dulu, supaya fokus awal ada di pilihan yang aman. */}
          <Tombol onClick={() => dialogRef.current?.close()}>Batal</Tombol>
          <Tombol jenis="utama" onClick={hapus}>
            Hapus riwayat
          </Tombol>
        </div>
      </dialog>
    </div>
  );
}

function Daftar({ riwayat, games }: { riwayat: readonly Catatan[]; games: Game[] }) {
  return (
    <ul className={`panel ${gaya.daftar}`}>
      {riwayat.map((catatan) => {
        // Game yang sudah dicopot dari katalog tidak ditampilkan, tetapi skornya tetap disimpan.
        const game = games.find(({ slug }) => slug === catatan.slug);
        return game && <Baris key={game.slug} game={game} catatan={catatan} />;
      })}
    </ul>
  );
}

function Baris({ game, catatan }: { game: Game; catatan: Catatan }) {
  const skor = (nilai: number | null) =>
    nilai === null || !game.skor ? "Belum ada" : tulisSkor(nilai, game.skor.satuan);

  return (
    <li className={gaya.baris}>
      <img className={gaya.sampul} src={game.urlSampul} alt="" width={56} height={56} />
      <Link className={gaya.judul} to={`/main/${game.slug}`} onClick={() => siapkanLayar(game)}>
        {game.judul}
      </Link>
      <dl className={gaya.angka}>
        {game.skor && (
          <>
            <div>
              <dt>Skor terbaik</dt>
              <dd className={gaya.terbaik}>{skor(catatan.skorTerbaik)}</dd>
            </div>
            <div>
              <dt>Skor terakhir</dt>
              <dd>{skor(catatan.skorTerakhir)}</dd>
            </div>
          </>
        )}
        <div>
          <dt>Terakhir main</dt>
          <dd>{tulisWaktu(catatan.terakhirMain)}</dd>
        </div>
      </dl>
    </li>
  );
}
