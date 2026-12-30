import { Link, Outlet, ScrollRestoration, useLocation, useOutletContext } from "react-router";
import { useData, type Keadaan } from "../ambil-data.ts";
import { NAMA_JENIS, SEMUA_JENIS, type Karya } from "../karya.ts";
import gaya from "./Kerangka.module.css";

type DaftarKarya = Keadaan<{ karya: Karya[] }>;

/** Daftar karya diambil sekali oleh kerangka, lalu dipakai bersama oleh semua halaman. */
export const useDaftarKarya = () => useOutletContext<DaftarKarya>();

/** Bagian yang sama di semua halaman. Isi tiap halaman muncul di <Outlet />. */
export function Kerangka() {
  const daftar = useData<{ karya: Karya[] }>("/api/karya");
  const { pathname } = useLocation();
  const tandai = (alamat: string) => (pathname === alamat ? "page" : undefined);

  return (
    <div className={gaya.kerangka}>
      <a className={gaya.lompat} href="#isi">
        Langsung ke isi
      </a>
      <header className={gaya.samping}>
        <Link className={gaya.merek} to="/">
          Karyaria
        </Link>
        <nav className={gaya.navigasi} aria-label="Utama">
          {/* Di HP, pilihan jenis disembunyikan saat bermain supaya game mendapat ruang. */}
          <ul className={`${gaya.jenis} ${pathname.startsWith("/main/") ? gaya.hanyaLebar : ""}`}>
            <li>
              <Link to="/" aria-current={tandai("/")}>
                Semua<span className={gaya.hanyaLebar}>&nbsp;karya</span>
              </Link>
            </li>
            {SEMUA_JENIS.map((jenis) => (
              <li key={jenis}>
                <Link to={`/${jenis}`} aria-current={tandai(`/${jenis}`)}>
                  {NAMA_JENIS[jenis]}
                </Link>
              </li>
            ))}
          </ul>
          <ul className={gaya.lain}>
            <li>
              <Link to="/riwayat" aria-current={tandai("/riwayat")}>
                Riwayat main
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <main id="isi" className={gaya.isi} tabIndex={-1}>
        <Outlet context={daftar} />
      </main>
      <ScrollRestoration />
    </div>
  );
}
