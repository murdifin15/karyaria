import { Link } from "react-router";
import type { Game } from "../game.ts";
import { siapkanLayar } from "../layar-penuh.ts";
import { NAMA_KATEGORI } from "../saring.ts";
import gaya from "./DaftarSampul.module.css";

type Props = {
  games: Game[];
  /** Jumlah game di seluruh katalog. Makin sedikit, makin besar sampulnya. */
  jumlahSemua: number;
  terakhirMain?: string;
};

export function DaftarSampul({ games, jumlahSemua, terakhirMain }: Props) {
  return (
    <ul className={gaya.daftar} data-jumlah={Math.min(jumlahSemua, 4)}>
      {games.map((game, i) => (
        <li key={game.slug}>
          <Link className={gaya.game} to={`/main/${game.slug}`} onClick={() => siapkanLayar(game)}>
            <img
              className={gaya.sampul}
              src={game.urlSampul}
              alt=""
              width={1200}
              height={1200}
              loading={i < 8 ? "eager" : "lazy"}
            />
            <span className={gaya.judul}>{game.judul}</span>{" "}
            <span className={gaya.keterangan}>{NAMA_KATEGORI[game.kategori]}</span>
            {game.slug === terakhirMain && (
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
