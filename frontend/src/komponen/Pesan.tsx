import type { ReactNode } from "react";
import gaya from "./Pesan.module.css";

type Props = {
  judul: string;
  isi: string;
  tindakan?: ReactNode;
  /** Pakai 2 bila halaman sudah punya judul sendiri. */
  tingkat?: 1 | 2;
};

/** Panel untuk kesalahan: apa yang terjadi, lalu apa yang bisa dilakukan. */
export function Pesan({ judul, isi, tindakan, tingkat = 1 }: Props) {
  const Judul = `h${tingkat}` as const;
  return (
    <section className={`panel ${gaya.pesan}`} role="alert">
      <Judul>{judul}</Judul>
      <p>{isi}</p>
      {tindakan}
    </section>
  );
}
