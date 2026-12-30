import type { ComponentProps } from "react";
import { Link } from "react-router";
import gaya from "./Tombol.module.css";

type Jenis = {
  /** "utama" berlatar putih, maksimal satu per layar. */
  jenis?: "utama" | "biasa";
};

const kelas = (jenis: "utama" | "biasa") => `${gaya.tombol} ${gaya[jenis]}`;

/** Untuk tindakan di halaman ini. */
export function Tombol({ jenis = "biasa", ...sisa }: Jenis & Omit<ComponentProps<"button">, "className">) {
  return <button type="button" {...sisa} className={kelas(jenis)} />;
}

/** Untuk alamat di luar situs ini, seperti web lain atau file unduhan. */
export function TautanLuar({ jenis = "biasa", ...sisa }: Jenis & Omit<ComponentProps<"a">, "className">) {
  return <a {...sisa} className={kelas(jenis)} />;
}

/** Untuk pindah halaman. Tampilannya sama dengan tombol. */
export function TautanTombol({ jenis = "biasa", ...sisa }: Jenis & Omit<ComponentProps<typeof Link>, "className">) {
  return <Link {...sisa} className={kelas(jenis)} />;
}
