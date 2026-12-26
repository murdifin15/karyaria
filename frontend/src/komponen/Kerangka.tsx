import { Link, Outlet, ScrollRestoration, useLocation, useOutletContext, useSearchParams } from "react-router";
import { useData, type Keadaan } from "../ambil-data.ts";
import type { Game } from "../game.ts";
import { kategoriTerisi, NAMA_KATEGORI } from "../saring.ts";
import gaya from "./Kerangka.module.css";

type DaftarGame = Keadaan<{ games: Game[] }>;

/** Daftar game diambil sekali oleh kerangka, lalu dipakai bersama oleh menu dan halaman. */
export const useDaftarGame = () => useOutletContext<DaftarGame>();

/** Bagian yang sama di semua halaman. Isi tiap halaman muncul di <Outlet />. */
export function Kerangka() {
  const games = useData<{ games: Game[] }>("/api/games");
  const { pathname } = useLocation();
  const [parameter] = useSearchParams();

  const pilihan = kategoriTerisi(games.jenis === "siap" ? games.data.games : []);
  const diKatalog = pathname === "/";
  const aktif = diKatalog ? pilihan.find((nama) => nama === parameter.get("kategori")) : undefined;
  const tandai = (cocok: boolean) => (cocok ? "page" : undefined);

  return (
    <div className={gaya.kerangka}>
      <a className={gaya.lompat} href="#isi">
        Langsung ke isi
      </a>
      <header className={gaya.samping}>
        <Link className={gaya.merek} to="/">
          Lapakgame
        </Link>
        <nav className={gaya.navigasi} aria-label="Utama">
          <ul className={gaya.utama}>
            <li>
              <Link to="/" aria-current={tandai(diKatalog && !aktif)}>
                Semua game
              </Link>
            </li>
            <li>
              <Link to="/riwayat" aria-current={tandai(pathname === "/riwayat")}>
                Riwayat main
              </Link>
            </li>
          </ul>
          {pilihan.length >= 2 && (
            <div className={diKatalog ? undefined : gaya.hanyaLebar}>
              <p id="judul-kategori" className={gaya.judulKategori}>
                Kategori
              </p>
              <ul className={gaya.kategori} aria-labelledby="judul-kategori">
                {pilihan.map((nama) => (
                  <li key={nama}>
                    <Link to={`/?kategori=${nama}`} aria-current={tandai(nama === aktif)}>
                      {NAMA_KATEGORI[nama]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      </header>
      <main id="isi" className={gaya.isi} tabIndex={-1}>
        <Outlet context={games} />
      </main>
      <ScrollRestoration />
    </div>
  );
}
