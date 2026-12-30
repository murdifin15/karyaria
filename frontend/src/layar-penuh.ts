import { useEffect, useState, type RefObject } from "react";
import type { Game } from "./karya.ts";

type InfoLayar = Pick<Game, "rasio" | "kontrol">;

/** Rasio lebar dibagi tinggi, misalnya "16:9" menjadi 1,78. */
export function hitungRasio(rasio: Game["rasio"]): number {
  const [lebar, tinggi] = rasio.split(":").map(Number) as [number, number];
  return lebar / tinggi;
}

/** Di HP dan tablet, game yang melebar ditampilkan mendatar saat layar penuh. */
export function tampilMendatar(game: Pick<Game, "rasio">, sentuh = layarSentuh()): boolean {
  return sentuh && hitungRasio(game.rasio) > 1;
}

/**
 * Game mendatar langsung dibuka layar penuh. Kecuali game yang butuh keyboard, karena
 * pemberitahuannya ada di halaman main dan akan tertutup.
 */
export function langsungPenuh(game: InfoLayar, sentuh = layarSentuh()): boolean {
  return tampilMendatar(game, sentuh) && game.kontrol.sentuh !== null;
}

/**
 * Dipasang di tautan menuju halaman main. Browser hanya mengizinkan layar penuh saat ada
 * ketukan, jadi diminta di sini, bukan setelah halaman main terbuka.
 */
export function siapkanLayar(game: InfoLayar) {
  if (langsungPenuh(game)) void mintaPenuh(true);
}

/** Keluar dari layar penuh milik browser, bila sedang aktif. */
export function tutupPenuh() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}

/**
 * Layar penuh untuk satu elemen. Elemennya memenuhi jendela lewat CSS, lalu browser diminta
 * menyembunyikan sisanya. Bila browser menolak (misalnya Safari di iPhone), game tetap
 * memenuhi jendela.
 */
export function useLayarPenuh(ref: RefObject<HTMLElement | null>, { mendatar, awal }: { mendatar: boolean; awal: boolean }) {
  const [penuh, setPenuh] = useState(awal);

  useEffect(() => {
    // Browser juga bisa keluar sendiri, misalnya lewat Esc atau tombol kembali di HP.
    const perbarui = () => {
      if (!document.fullscreenElement) setPenuh(false);
    };
    document.addEventListener("fullscreenchange", perbarui);
    return () => document.removeEventListener("fullscreenchange", perbarui);
  }, []);

  useEffect(() => {
    const elemen = ref.current;
    // Ditunda, karena StrictMode menjalankan pembersihan ini sekali walau halaman tidak ditinggalkan.
    return () => void setTimeout(() => !elemen?.isConnected && tutupPenuh());
  }, [ref]);

  useEffect(() => {
    if (!penuh) return;
    const tekan = (event: KeyboardEvent) => event.key === "Escape" && setPenuh(false);
    const gulirLama = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", tekan);
    return () => {
      document.body.style.overflow = gulirLama;
      document.removeEventListener("keydown", tekan);
    };
  }, [penuh]);

  return {
    penuh,
    masuk() {
      setPenuh(true);
      void mintaPenuh(mendatar);
    },
    keluar() {
      setPenuh(false);
      tutupPenuh();
    },
  };
}

function layarSentuh() {
  return matchMedia("(pointer: coarse)").matches;
}

/**
 * Seluruh halaman yang dibuat penuh, bukan area gamenya. Area game belum ada saat sampul
 * diketuk, dan browser melarang elemen yang sedang layar penuh diputar dengan CSS.
 */
async function mintaPenuh(mendatar: boolean) {
  try {
    await document.documentElement.requestFullscreen({ navigationUI: "hide" });
    if (mendatar) {
      // lock() belum ada di tipe TypeScript, karena hanya didukung sebagian browser.
      const arah = screen.orientation as ScreenOrientation & { lock(arah: "landscape"): Promise<void> };
      await arah.lock("landscape");
    }
  } catch {
    // Tidak apa-apa. CSS di Arena tetap memenuhi jendela dan memutar game bila layarnya tegak.
  }
}
