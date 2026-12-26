import gaya from "./KatalogKosong.module.css";

/** Pengganti daftar sampul selama belum ada game yang terpasang. */
export function KatalogKosong() {
  return (
    <section className={gaya.kosong}>
      <svg className={gaya.gambar} viewBox="0 0 960 600" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <path fill="#2a1bd0" d="M0 0h960v600H0z" />
        <circle cx="700" cy="430" r="410" fill="#3a2bf0" />
        <circle cx="700" cy="430" r="290" fill="#6a5cff" />
        <circle cx="700" cy="430" r="172" fill="#ffd9ec" />
        <path fill="#ff8fc4" d="M700 258a172 172 0 0 1 0 344 236 236 0 0 0 0-344z" />
        <circle cx="478" cy="243" r="40" fill="#ff6a3d" />
      </svg>
      <div className={gaya.teks}>
        <h1>Game pertama sedang dibuat</h1>
        <p>Begitu selesai, langsung bisa dimainkan di sini.</p>
      </div>
    </section>
  );
}
