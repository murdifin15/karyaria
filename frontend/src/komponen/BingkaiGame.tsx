import { useEffectEvent, useLayoutEffect, type RefObject } from "react";
import type { Game } from "../karya.ts";
import { sambungkanGame } from "../penghubung-game.ts";

type Props = {
  ref: RefObject<HTMLIFrameElement | null>;
  game: Pick<Game, "judul" | "urlMain">;
  className?: string;
  skorTerbaik: number | null;
  onSiap: () => void;
  onSelesai: (skor: number) => void;
};

export function BingkaiGame({ ref, game, className, skorTerbaik, onSiap, onSelesai }: Props) {
  // Selalu membaca nilai terbaru tanpa memutus sambungan setiap kali skor berubah.
  const ambilSkorTerbaik = useEffectEvent(() => skorTerbaik);
  const saatSiap = useEffectEvent(onSiap);
  const saatSelesai = useEffectEvent(onSelesai);

  // Layout effect berjalan sebelum iframe sempat memuat, jadi pesan "siap" tidak terlewat.
  useLayoutEffect(() => {
    if (!ref.current) return;
    return sambungkanGame({
      iframe: ref.current,
      ambilSkorTerbaik: () => ambilSkorTerbaik(),
      saatSiap: () => saatSiap(),
      saatSelesai: (skor) => saatSelesai(skor),
    });
  }, [ref]);

  return (
    <iframe
      ref={ref}
      className={className}
      title={game.judul}
      src={game.urlMain}
      // Tanpa allow-same-origin, game tidak bisa menyentuh halaman atau data platform.
      sandbox="allow-scripts"
    />
  );
}
