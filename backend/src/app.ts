import compression from "compression";
import express, { type ErrorRequestHandler } from "express";
import path from "node:path";
import type { Karya } from "./karya.ts";
import type { FolderKatalog } from "./katalog.ts";
import { ALAMAT_HALAMAN } from "./rute.ts";

type Pilihan = FolderKatalog & {
  karya: Karya[];
  /** Hasil build frontend. Dikosongkan saat pengembangan, karena Vite yang menyajikannya. */
  folderWeb?: string;
};

// Dipisah dari server.ts supaya bisa diuji dengan folder game buatan.
export function buatApp({ karya, folderGames, folderKarya, folderWeb }: Pilihan) {
  const app = express();
  app.disable("x-powered-by");
  app.use(compression());

  app.get("/api/status", (_req, res) => {
    res.json({ status: "ok", waktuServer: new Date().toISOString() });
  });

  app.get("/api/karya", (_req, res) => {
    res.json({ karya });
  });

  app.get("/api/karya/:slug", (req, res) => {
    const satu = karya.find(({ slug }) => slug === req.params.slug);
    if (!satu) {
      res.status(404).json({ pesan: "Karya tidak ditemukan" });
      return;
    }
    res.json(satu);
  });

  app.use(
    "/games",
    express.static(folderGames, {
      // Game berjalan di iframe ber-sandbox, yang dianggap browser sebagai situs lain.
      // Tanpa izin ini, modul JavaScript milik game akan ditolak.
      setHeaders: (res) => res.setHeader("Access-Control-Allow-Origin", "*"),
    }),
  );

  // Hanya gambar. /karya/nama tanpa nama file adalah halaman info, yang dijawab pasangWeb.
  app.use("/karya", express.static(folderKarya, { index: false, redirect: false }));

  if (folderWeb) pasangWeb(app, folderWeb);

  app.use((_req, res) => {
    res.status(404).json({ pesan: "Alamat tidak ditemukan" });
  });
  app.use(tanganiKesalahan);

  return app;
}

function pasangWeb(app: express.Express, folderWeb: string) {
  // Nama file di assets berubah setiap kali isinya berubah, jadi aman disimpan browser lama-lama.
  app.use(
    "/assets",
    express.static(path.join(folderWeb, "assets"), { immutable: true, maxAge: "1y" }),
  );
  app.use(express.static(folderWeb));

  app.get(ALAMAT_HALAMAN, (_req, res) => {
    // root dipisah, supaya proyek di dalam folder berawalan titik tidak dianggap file tersembunyi.
    res.sendFile("index.html", { root: folderWeb });
  });
}

// Tanpa ini, Express mengirim rincian kesalahan server ke pengunjung.
const tanganiKesalahan: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status === 500) console.error(error);
  res.status(status).json({ pesan: status === 500 ? "Server bermasalah" : "Permintaan tidak valid" });
};
