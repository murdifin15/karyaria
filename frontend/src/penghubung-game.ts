// Pesan antara platform dan game, sesuai PRD bagian 6.3.
const SUMBER = "lapakgame";
const VERSI = 1;

export type PesanGame = { jenis: "siap" } | { jenis: "selesai"; skor: number };

/** Mengubah data mentah menjadi pesan game, atau null bila bentuknya salah. */
export function bacaPesan(mentah: unknown): PesanGame | null {
  if (!objek(mentah) || mentah.sumber !== SUMBER || mentah.versi !== VERSI) return null;
  if (mentah.jenis === "siap") return { jenis: "siap" };
  if (mentah.jenis === "selesai" && objek(mentah.data)) {
    const { skor } = mentah.data;
    if (typeof skor === "number" && Number.isFinite(skor)) return { jenis: "selesai", skor };
  }
  return null;
}

type Sambungan = {
  iframe: Pick<HTMLIFrameElement, "contentWindow">;
  /** Dipanggil saat game siap. Hasilnya dikirim ke game. */
  ambilSkorTerbaik: () => number | null;
  saatSiap?: () => void;
  saatSelesai: (skor: number) => void;
  /** Hanya diganti saat pengujian. */
  jendela?: Pick<Window, "addEventListener" | "removeEventListener">;
};

/** Mulai mendengarkan game di dalam iframe. Mengembalikan fungsi untuk berhenti. */
export function sambungkanGame({
  iframe,
  ambilSkorTerbaik,
  saatSiap,
  saatSelesai,
  jendela = window,
}: Sambungan): () => void {
  function terima(event: MessageEvent) {
    // Iframe ber-sandbox selalu berasal dari "null", jadi event.origin tidak bisa
    // dipakai. Pengirim dikenali dari jendelanya.
    const jendelaGame = iframe.contentWindow;
    if (!jendelaGame || event.source !== jendelaGame) return;

    const pesan = bacaPesan(event.data);
    if (pesan?.jenis === "siap") {
      // Tujuan "*" diperlukan karena asal "null" tidak bisa disebut. Aman, karena
      // pesan hanya masuk ke jendela game ini dan isinya bukan rahasia.
      jendelaGame.postMessage(
        {
          sumber: SUMBER,
          versi: VERSI,
          jenis: "mulai",
          data: { skorTerbaik: ambilSkorTerbaik() },
        },
        "*",
      );
      saatSiap?.();
    } else if (pesan?.jenis === "selesai") {
      saatSelesai(pesan.skor);
    }
  }

  jendela.addEventListener("message", terima);
  return () => jendela.removeEventListener("message", terima);
}

function objek(nilai: unknown): nilai is Record<string, unknown> {
  return typeof nilai === "object" && nilai !== null;
}
