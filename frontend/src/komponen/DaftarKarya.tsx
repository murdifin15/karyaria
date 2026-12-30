import { Link } from "react-router";
import { alamatKarya, type Karya } from "../karya.ts";
import { siapkanLayar } from "../layar-penuh.ts";
import { keterangan } from "../saring.ts";
import gaya from "./DaftarKarya.module.css";
import { Sampul } from "./Sampul.tsx";

type Props = {
  karya: Karya[];
  /** Jumlah semua karya di situs. Makin sedikit, makin besar sampulnya. */
  jumlahSemua: number;
  terakhirMain?: string;
};

export function DaftarKarya({ karya, jumlahSemua, terakhirMain }: Props) {
  return (
    <ul className={gaya.daftar} data-jumlah={Math.min(jumlahSemua, 4)}>
      {karya.map((satu, i) => (
        <li key={satu.slug}>
          <Link
            className={gaya.karya}
            to={alamatKarya(satu)}
            onClick={() => satu.jenis === "game" && siapkanLayar(satu)}
          >
            <Sampul className={gaya.sampul} karya={satu} loading={i < 8 ? "eager" : "lazy"} />
            <span className={gaya.judul}>{satu.judul}</span>{" "}
            <span className={gaya.keterangan}>{keterangan(satu)}</span>
            {satu.slug === terakhirMain && (
              <>
                {" "}
                <span className={gaya.keterangan}>Terakhir dimainkan</span>
              </>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
