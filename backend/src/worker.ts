import type { Karya } from "./karya.ts";
import { ALAMAT_HALAMAN } from "./rute.ts";

type Lingkungan = {
  /** File web, game, dan gambar karya yang diunggah ke Cloudflare. */
  ASSETS: { fetch(permintaan: Request): Promise<Response> };
};

/**
 * Pengganti Express di Cloudflare. File yang ada dikirim langsung oleh Cloudflare, jadi program
 * ini hanya dipanggil untuk /api dan alamat yang tidak punya file. Jawabannya sama dengan app.ts.
 */
export function buatWorker(karya: Karya[]) {
  return {
    async fetch(permintaan: Request, { ASSETS }: Lingkungan): Promise<Response> {
      const alamat = new URL(permintaan.url);
      const { pathname } = alamat;

      if (permintaan.method !== "GET" && permintaan.method !== "HEAD") {
        return tidakAda("Alamat tidak ditemukan");
      }
      if (pathname === "/api/status") {
        return Response.json({ status: "ok", waktuServer: new Date().toISOString() });
      }
      if (pathname === "/api/karya") return Response.json({ karya });

      const slug = /^\/api\/karya\/([^/]+)$/.exec(pathname)?.[1];
      if (slug) {
        const satu = karya.find((satu) => satu.slug === slug);
        return satu ? Response.json(satu) : tidakAda("Karya tidak ditemukan");
      }

      if (ALAMAT_HALAMAN.test(pathname)) {
        return ASSETS.fetch(new Request(new URL("/index.html", alamat), permintaan));
      }
      return tidakAda("Alamat tidak ditemukan");
    },
  };
}

const tidakAda = (pesan: string) => Response.json({ pesan }, { status: 404 });
