import { useEffect, useState, type RefObject } from "react";

/**
 * Layar penuh untuk satu elemen. "asli" memakai fitur browser. "pengganti" hanya memenuhi
 * jendela, untuk browser yang tidak mendukungnya (misalnya Safari di iPhone).
 */
export function useLayarPenuh(ref: RefObject<HTMLElement | null>) {
  const [mode, setMode] = useState<"tidak" | "asli" | "pengganti">("tidak");

  useEffect(() => {
    // Browser juga bisa keluar sendiri, misalnya lewat tombol Esc.
    function perbarui() {
      const asli = document.fullscreenElement !== null && document.fullscreenElement === ref.current;
      setMode((lama) => (asli ? "asli" : lama === "asli" ? "tidak" : lama));
    }
    document.addEventListener("fullscreenchange", perbarui);
    return () => document.removeEventListener("fullscreenchange", perbarui);
  }, [ref]);

  useEffect(() => {
    if (mode !== "pengganti") return;
    const tekan = (event: KeyboardEvent) => event.key === "Escape" && setMode("tidak");
    const gulirLama = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", tekan);
    return () => {
      document.body.style.overflow = gulirLama;
      document.removeEventListener("keydown", tekan);
    };
  }, [mode]);

  return {
    penuh: mode !== "tidak",
    async masuk() {
      try {
        if (!ref.current?.requestFullscreen) throw new Error("tidak didukung");
        await ref.current.requestFullscreen();
      } catch {
        setMode("pengganti");
      }
    },
    keluar() {
      if (mode === "asli") void document.exitFullscreen();
      else setMode("tidak");
    },
  };
}
