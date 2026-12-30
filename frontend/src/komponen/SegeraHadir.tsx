import { NAMA_JENIS, type Jenis } from "../karya.ts";
import { Planet } from "./Planet.tsx";
import gaya from "./SegeraHadir.module.css";
import { TautanTombol } from "./Tombol.tsx";

/** Isi halaman jenis yang belum punya karya. */
export function SegeraHadir({ jenis, adaGame }: { jenis: Jenis; adaGame: boolean }) {
  return (
    <section className={`panel ${gaya.panel}`}>
      <div className={gaya.teks}>
        <h1>{NAMA_JENIS[jenis]} segera hadir</h1>
        {adaGame && (
          <>
            <p>Sambil menunggu, coba gamenya dulu.</p>
            <TautanTombol jenis="utama" to="/game">
              Lihat game
            </TautanTombol>
          </>
        )}
      </div>
      {jenis === "app" ? (
        <Planet className={gaya.hp} lebar={200} tinggi={400} />
      ) : (
        <Planet className={gaya.layar} lebar={640} tinggi={400} />
      )}
    </section>
  );
}
