import type { Game } from "./game.ts";

export type Kategori = Game["kategori"];

/** Nama yang ditampilkan. Urutannya menjadi urutan di menu. */
export const NAMA_KATEGORI: Record<Kategori, string> = {
  arkade: "Arkade",
  puzzle: "Puzzle",
  refleks: "Refleks",
  kuis: "Kuis",
  strategi: "Strategi",
};

type BagianGame = Pick<Game, "judul" | "kategori">;

/** Kategori yang benar-benar punya game. */
export function kategoriTerisi(games: BagianGame[]): Kategori[] {
  const semua = Object.keys(NAMA_KATEGORI) as Kategori[];
  return semua.filter((kategori) => games.some((game) => game.kategori === kategori));
}

export function saringGames<T extends BagianGame>(
  games: T[],
  { cari, kategori }: { cari: string; kategori: Kategori | null },
): T[] {
  const kata = rapikan(cari);
  return games.filter(
    (game) =>
      (kategori === null || game.kategori === kategori) && rapikan(game.judul).includes(kata),
  );
}

function rapikan(teks: string): string {
  return teks.trim().replace(/\s+/g, " ").toLocaleLowerCase("id");
}
