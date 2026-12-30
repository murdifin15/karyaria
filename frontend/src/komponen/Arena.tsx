import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Game } from "../karya.ts";
import { hitungRasio, langsungPenuh, tampilMendatar, useLayarPenuh } from "../layar-penuh.ts";
import gaya from "./Arena.module.css";
import { BingkaiGame } from "./BingkaiGame.tsx";
import { Pesan } from "./Pesan.tsx";
import { TautanTombol, Tombol } from "./Tombol.tsx";

const BATAS_MUAT = 10_000;

type Props = {
  game: Game;
  skorTerbaik: number | null;
  onSiap: () => void;
  onSelesai: (skor: number) => void;
};

/** Area game beserta judul dan tombolnya: memuat, gagal, main, dan layar penuh. */
export function Arena({ game, skorTerbaik, onSiap, onSelesai }: Props) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [status, setStatus] = useState<"memuat" | "siap" | "gagal">("memuat");
  const [percobaan, setPercobaan] = useState(1);
  // Ditentukan sekali saat game dibuka. Setelah pemain keluar, layar penuh tidak aktif lagi sendiri.
  const [mendatar] = useState(() => tampilMendatar(game));
  const { penuh, masuk, keluar } = useLayarPenuh(arenaRef, { mendatar, awal: langsungPenuh(game) });
  const siap = status === "siap";

  useEffect(() => {
    if (status !== "memuat") return;
    const pengingat = setTimeout(() => setStatus("gagal"), BATAS_MUAT);
    return () => clearTimeout(pengingat);
  }, [status, percobaan]);

  // Keyboard langsung ke game saat game siap, dan saat masuk atau keluar layar penuh.
  // Fokus tidak direbut bila pemain sedang berada di tautan atau tombol lain.
  useEffect(() => {
    const { activeElement } = document;
    const bebas = !activeElement || activeElement === document.body;
    if (siap && (bebas || penuh)) iframeRef.current?.focus({ preventScroll: true });
  }, [siap, penuh]);

  function muatUlang() {
    setStatus("memuat");
    setPercobaan((n) => n + 1);
  }

  const rasio = hitungRasio(game.rasio);
  const kelas = [
    gaya.arena,
    rasio > 1 && gaya.melebar,
    penuh && gaya.penuh,
    penuh && mendatar && gaya.mendatar,
  ];

  return (
    <div>
      <div
        ref={arenaRef}
        className={kelas.filter(Boolean).join(" ")}
        style={{ "--rasio": rasio } as CSSProperties}
      >
        <img key="cahaya" className={gaya.cahaya} src={game.urlSampul} alt="" />
        {penuh && (
          <button
            type="button"
            className={gaya.keluar}
            onClick={keluar}
            aria-label="Keluar layar penuh"
            title="Keluar layar penuh"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
        {/* key menjaga iframe tidak dibuat ulang saat tombol di atasnya muncul. */}
        <div key="panggung" className={gaya.panggung}>
          <BingkaiGame
            // key baru membuat iframe baru, yaitu memuat game dari awal.
            key={percobaan}
            ref={iframeRef}
            className={`${gaya.game} ${siap ? "" : gaya.belumSiap}`}
            game={game}
            skorTerbaik={skorTerbaik}
            // Game yang terlambat siap tetap boleh dimainkan.
            onSiap={() => {
              setStatus("siap");
              onSiap();
            }}
            onSelesai={onSelesai}
          />
          {status === "memuat" && (
            <p className={gaya.lapisan} role="status">
              Membuka game...
            </p>
          )}
          {status === "gagal" && (
            <div className={gaya.lapisan}>
              <Pesan
                tingkat={2}
                judul="Game ini belum bisa dibuka"
                isi="Periksa koneksi, lalu muat ulang."
                tindakan={
                  <Tombol jenis="utama" onClick={muatUlang}>
                    Muat ulang
                  </Tombol>
                }
              />
            </div>
          )}
        </div>
      </div>
      <div className={gaya.bawah}>
        <h1>{game.judul}</h1>
        <div className={gaya.aksi}>
          <Tombol onClick={masuk}>Layar penuh</Tombol>
          <TautanTombol to="/">Lihat semua karya</TautanTombol>
        </div>
      </div>
    </div>
  );
}
