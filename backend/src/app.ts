import compression from "compression";
import express, { type ErrorRequestHandler } from "express";
import path from "node:path";
import type { Game } from "./game.ts";

type Pilihan = {
  games: Game[];
  folderGames: string;
  /** Hasil build frontend. Dikosongkan saat pengembangan, karena Vite yang menyajikannya. */
  folderWeb?: string;
};

// Dipisah dari server.ts supaya bisa diuji dengan folder game buatan.
export function buatApp({ games, folderGames, folderWeb }: Pilihan) {
  const app = express();
  app.disable("x-powered-by");
  app.use(compression());

  app.get("/api/status", (_req, res) => {
    res.json({ status: "ok", waktuServer: new Date().toISOString() });
  });

  app.get("/api/games", (_req, res) => {
    res.json({ games });
  });

  app.get("/api/games/:slug", (req, res) => {
    const game = games.find(({ slug }) => slug === req.params.slug);
    if (!game) {
      res.status(404).json({ pesan: "Game tidak ditemukan" });
      return;
    }
    res.json(game);
  });

  app.use(
    "/games",
    express.static(folderGames, {
      // Game berjalan di iframe ber-sandbox, yang dianggap browser sebagai situs lain.
      // Tanpa izin ini, modul JavaScript milik game akan ditolak.
      setHeaders: (res) => res.setHeader("Access-Control-Allow-Origin", "*"),
    }),
  );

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

  // Alamat seperti /riwayat tidak punya file sendiri. React Router yang membacanya di browser.
  // Alamat bertitik berarti file, jadi file yang tidak ada tetap dijawab 404.
  app.get(/^\/(?!(?:api|games|assets)(?:\/|$))[^.]*$/, (_req, res) => {
    res.sendFile(path.join(folderWeb, "index.html"));
  });
}

// Tanpa ini, Express mengirim rincian kesalahan server ke pengunjung.
const tanganiKesalahan: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status === 500) console.error(error);
  res.status(status).json({ pesan: status === 500 ? "Server bermasalah" : "Permintaan tidak valid" });
};
