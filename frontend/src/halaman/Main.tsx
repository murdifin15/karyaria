import { useEffect } from "react";
import { Navigate, useParams } from "react-router";
import { useData } from "../ambil-data.ts";
import { alamatKarya, type Game, type Karya } from "../karya.ts";
import { Arena } from "../komponen/Arena.tsx";
import { Pesan } from "../komponen/Pesan.tsx";
import { TautanTombol, Tombol } from "../komponen/Tombol.tsx";
import { tutupPenuh } from "../layar-penuh.ts";
import { penyimpanan, useRiwayat } from "../penyimpanan.ts";
import { catatMain, catatSkor, tulisSkor } from "../riwayat.ts";
import gaya from "./Main.module.css";

export function Main() {
  const { slug = "" } = useParams();
  const game = useData<Karya>(`/api/karya/${encodeURIComponent(slug)}`);

  // Layar penuh sudah diminta saat sampul diketuk. Bila gamenya gagal dibuka, batalkan.
  const batal = game.jenis === "gagal" || game.jenis === "tidak-ada";
  useEffect(() => {
    if (batal) tutupPenuh();
  }, [batal]);

  switch (game.jenis) {
    case "memuat":
      return <p role="status">Membuka game...</p>;
    case "tidak-ada":
      return (
        <>
          <title>Game tidak ditemukan | Karyaria</title>
          <Pesan
            judul="Game tidak ditemukan"
            isi="Mungkin alamatnya salah ketik."
            tindakan={
              <TautanTombol jenis="utama" to="/">
                Lihat semua karya
              </TautanTombol>
            }
          />
        </>
      );
    case "gagal":
      return (
        <>
          <title>Karyaria</title>
          <Pesan
            judul="Game ini belum bisa dibuka"
            isi="Periksa koneksi, lalu muat ulang."
            tindakan={
              <Tombol jenis="utama" onClick={() => location.reload()}>
                Muat ulang
              </Tombol>
            }
          />
        </>
      );
    case "siap":
      if (game.data.jenis !== "game") return <Navigate to={alamatKarya(game.data)} replace />;
      return <HalamanGame key={game.data.slug} game={game.data} />;
  }
}

function HalamanGame({ game }: { game: Game }) {
  const { riwayat } = useRiwayat();
  const skorTerbaik = riwayat.find((catatan) => catatan.slug === game.slug)?.skorTerbaik ?? null;

  function simpanSkor(skor: number) {
    if (!game.skor) return;
    const { urutan } = game.skor;
    penyimpanan.ubah((lama) => catatSkor(lama, game.slug, skor, urutan, new Date()));
  }

  return (
    <div className={gaya.halaman}>
      <title>{`${game.judul} | Karyaria`}</title>
      {game.kontrol.sentuh === null && (
        <p className={`panel ${gaya.butuhKeyboard}`}>
          Game ini butuh keyboard. Buka di laptop untuk memainkannya.
        </p>
      )}
      <Arena
        game={game}
        skorTerbaik={skorTerbaik}
        onSiap={() => penyimpanan.ubah((lama) => catatMain(lama, game.slug, new Date()))}
        onSelesai={simpanSkor}
      />
      <Info game={game} skorTerbaik={skorTerbaik} />
    </div>
  );
}

function Info({ game, skorTerbaik }: { game: Game; skorTerbaik: number | null }) {
  const { keyboard, sentuh } = game.kontrol;

  return (
    <div className={gaya.info}>
      <p className={gaya.deskripsi}>{game.deskripsi}</p>
      {game.skor && (
        <div role="status">
          <h2>Skor terbaik</h2>
          {skorTerbaik === null ? (
            <p>Belum ada skor. Selesaikan satu ronde untuk mencatatnya.</p>
          ) : (
            <p className={gaya.skor}>{tulisSkor(skorTerbaik, game.skor.satuan)}</p>
          )}
        </div>
      )}
      {(keyboard || sentuh) && (
        <div>
          <h2>Cara main</h2>
          <dl className={gaya.kontrol}>
            {keyboard && (
              <div>
                <dt>Keyboard</dt>
                <dd>{keyboard}</dd>
              </div>
            )}
            {sentuh && (
              <div>
                <dt>Sentuh</dt>
                <dd>{sentuh}</dd>
              </div>
            )}
          </dl>
        </div>
      )}
    </div>
  );
}
