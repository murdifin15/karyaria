import { Navigate, useParams } from "react-router";
import { useData } from "../ambil-data.ts";
import { alamatKarya, type App, type Karya, type Web } from "../karya.ts";
import { Pesan } from "../komponen/Pesan.tsx";
import { Sampul } from "../komponen/Sampul.tsx";
import { TautanLuar, TautanTombol, Tombol } from "../komponen/Tombol.tsx";
import gaya from "./Info.module.css";

/** Halaman info untuk web dan app. Game tidak punya halaman ini, karena langsung dimainkan. */
export function Info() {
  const { slug = "" } = useParams();
  const karya = useData<Karya>(`/api/karya/${encodeURIComponent(slug)}`);

  switch (karya.jenis) {
    case "memuat":
      return <p role="status">Membuka halaman...</p>;
    case "tidak-ada":
      return (
        <>
          <title>Karya tidak ditemukan | Karyaria</title>
          <Pesan
            judul="Karya tidak ditemukan"
            isi="Mungkin alamatnya salah ketik."
            tindakan={
              <TautanTombol jenis="utama" to="/">
                Lihat semua karya
              </TautanTombol>
            }
          />
        </>
      );
    case "gagal":
      return (
        <>
          <title>Karyaria</title>
          <Pesan
            judul="Halaman ini belum bisa dibuka"
            isi="Periksa koneksi, lalu muat ulang."
            tindakan={
              <Tombol jenis="utama" onClick={() => location.reload()}>
                Muat ulang
              </Tombol>
            }
          />
        </>
      );
    case "siap":
      if (karya.data.jenis === "game") return <Navigate to={alamatKarya(karya.data)} replace />;
      return <Isi karya={karya.data} />;
  }
}

function Isi({ karya }: { karya: Web | App }) {
  return (
    <article className={gaya.halaman}>
      <title>{`${karya.judul} | Karyaria`}</title>
      <Sampul className={`${gaya.panggung} ${gaya[karya.jenis]}`} karya={karya} />
      <div className={gaya.kepala}>
        <h1>{karya.judul}</h1>
        {karya.jenis === "web" ? (
          <TautanLuar jenis="utama" href={karya.tautan} target="_blank" rel="noopener">
            Buka web
          </TautanLuar>
        ) : (
          <TautanLuar jenis="utama" href={karya.unduhan.alamat}>
            Unduh APK
          </TautanLuar>
        )}
      </div>
      <div className={gaya.rincian}>
        <div className={gaya.cerita}>
          <p className={gaya.deskripsi}>{karya.deskripsi}</p>
          <p>{karya.penjelasan}</p>
        </div>
        {karya.jenis === "app" && <Pemasangan unduhan={karya.unduhan} />}
      </div>
      {karya.urlGambar.length > 0 && (
        <ul className={`${gaya.gambar} ${gaya[karya.jenis]}`} aria-label="Tangkapan layar">
          {karya.urlGambar.map((url, i) => (
            <li key={url}>
              <img src={url} alt={`Tampilan ${karya.judul}, gambar ${i + 1}`} loading="lazy" />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function Pemasangan({ unduhan }: Pick<App, "unduhan">) {
  return (
    <div className={gaya.pemasangan}>
      <p className={gaya.diKomputer}>App ini untuk HP Android. Buka halaman ini di HP untuk memasangnya.</p>
      <dl>
        <div>
          <dt>Versi</dt>
          <dd>{unduhan.versi}</dd>
        </div>
        <div>
          <dt>Ukuran</dt>
          <dd>{unduhan.ukuran}</dd>
        </div>
        <div>
          <dt>Android</dt>
          <dd>{unduhan.androidMinimal} atau lebih baru</dd>
        </div>
      </dl>
      <h2>Cara memasang</h2>
      <p>Buka file yang sudah diunduh. Bila Android bertanya, izinkan pemasangan dari browser ini.</p>
    </div>
  );
}
