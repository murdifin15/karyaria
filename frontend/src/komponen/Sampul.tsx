import type { Karya } from "../karya.ts";
import gaya from "./Sampul.module.css";

type Props = {
  karya: Pick<Karya, "jenis" | "urlSampul">;
  /** Mengatur ukuran kotaknya. */
  className?: string;
  loading?: "eager" | "lazy";
};

/** Game memenuhi kotaknya. Web dan app tampil sebagai layar di tengah cahayanya sendiri. */
export function Sampul({ karya: { jenis, urlSampul }, className = "", loading }: Props) {
  return (
    <span className={`${gaya.kotak} ${className}`}>
      {jenis !== "game" && <img className={gaya.cahaya} src={urlSampul} alt="" loading={loading} />}
      <img className={gaya[jenis]} src={urlSampul} alt="" loading={loading} />
    </span>
  );
}
