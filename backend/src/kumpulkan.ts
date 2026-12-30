import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { bacaKatalog, type FolderKatalog } from "./katalog.ts";

type Pilihan = FolderKatalog & {
  /** Hasil build frontend. */
  folderWeb: string;
  /** Dikosongkan dulu, lalu diisi ulang. */
  tujuan: string;
};

/**
 * Menyusun situs yang hanya berisi file, tanpa program server. Daftar karya ditulis ke data/,
 * dan vercel.json mengarahkan /api ke sana. Isinya sama dengan jawaban app.ts.
 */
export async function kumpulkan({ folderGames, folderKarya, folderWeb, tujuan }: Pilihan) {
  const katalog = await bacaKatalog({ folderGames, folderKarya });

  await rm(tujuan, { recursive: true, force: true });
  await cp(folderWeb, tujuan, { recursive: true });

  const folderData = path.join(tujuan, "data", "karya");
  await mkdir(folderData, { recursive: true });
  await writeFile(path.join(tujuan, "data", "karya.json"), JSON.stringify({ karya: katalog.karya }));

  for (const satu of katalog.karya) {
    const [asal, nama] = satu.jenis === "game" ? [folderGames, "games"] : [folderKarya, "karya"];
    await cp(path.join(asal, satu.slug), path.join(tujuan, nama, satu.slug), { recursive: true });
    await writeFile(path.join(folderData, `${satu.slug}.json`), JSON.stringify(satu));
  }
  return katalog;
}
