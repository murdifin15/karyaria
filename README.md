# Karyaria

[![Periksa](https://github.com/murdifin15/lapakgame/actions/workflows/periksa.yml/badge.svg)](https://github.com/murdifin15/lapakgame/actions/workflows/periksa.yml)

Etalase karya digital buatan sendiri: game, web, dan app. Pengunjung memilih karya lalu langsung mencobanya, tanpa daftar. Pembuat karya cukup menambah satu folder, tanpa mengubah kode platform.

**Buka webnya: https://lapakgame.murdifin15.workers.dev**

![Halaman Semua karya di Karyaria](docs/gambar/katalog.webp)

- **Game** dimainkan di situs ini, dengan layar penuh, untuk keyboard maupun sentuhan.
- **Web** dan **app** punya halaman info dengan tombol "Buka web" atau "Unduh APK".
- **Skor dan riwayat** tersimpan di browser pemain.
- **Game terisolasi.** Tiap game berjalan di iframe terkunci, jadi game yang rusak tidak ikut merusak web.

Dulu bernama Lapakgame. Nama lama masih dipakai di alamat web, repositori, dan sambungan game, supaya tautan dan game yang sudah ada tetap bekerja.

Dibuat dengan React, Vite, Express, dan TypeScript.

## Menjalankan

Butuh [Node.js](https://nodejs.org) 24 atau lebih baru.

```sh
git clone https://github.com/murdifin15/lapakgame.git
cd lapakgame
npm install
npm run dev
```

Buka http://localhost:5400. Hentikan dengan Ctrl+C. Lihat cara [menambah game](#cara-menambah-game) atau [menambah web dan app](#cara-menambah-web-atau-app).

## Perintah

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan backend dan frontend untuk pengembangan |
| `npm start` | Membuat hasil build, lalu menyajikan semuanya dari satu server di http://localhost:4400 |
| `npm run start:wifi` | Sama, tetapi bisa dibuka dari HP di Wi-Fi yang sama |
| `npm run cek` | Memeriksa tipe TypeScript |
| `npm test` | Menjalankan pengujian |
| `npm run build` | Membuat hasil build frontend di `frontend/dist` |
| `npm run build:cloudflare` | Mengumpulkan situs dan semua karya di `dist`, siap untuk Cloudflare |
| `npm run cloudflare` | Menjalankan simulasi Cloudflare di http://localhost:4600 |

Hentikan `npm run dev` sebelum `npm start`, karena keduanya memakai port 4400. Untuk `start:wifi`, buka alamat "Dari HP" yang muncul di terminal, dan pakai hanya di Wi-Fi yang kamu percaya. Bila Windows bertanya soal firewall, izinkan untuk jaringan privat.

## Susunan

```
backend/
  src/          server Express, port 4400
  games/        satu folder per game
  karya/        satu folder per web atau app
  test/
frontend/
  src/
    halaman/    satu file per halaman
    komponen/   bagian yang dipakai berulang
    gaya/       warna, huruf, dan jarak
  test/
sumber-game/      tempat membuat game yang punya proses build sendiri
docs/             dokumen perencanaan
wrangler.jsonc    pengaturan Cloudflare
```

- [PRD](docs/PRD.md): apa yang dibangun dan aturan sambungan game.
- [StyleGuide](docs/StyleGuide.md): warna, huruf, dan tata letak.
- [Tasks](docs/Tasks.md): kemajuan dan rencana berikutnya.

## Menayangkan di Cloudflare

Situs dan semua karya tayang di satu Cloudflare Worker, cukup dengan paket gratis. File dikirim langsung oleh Cloudflare, dan [worker.ts](backend/src/worker.ts) menggantikan Express untuk alamat `/api`. Pengaturannya ada di [wrangler.jsonc](wrangler.jsonc).

1. Coba dulu dengan `npm run cloudflare`.
2. Di [dashboard Cloudflare](https://dash.cloudflare.com), buat Worker baru dengan mengimpor repositori GitHub ini.
3. Isi nama Worker `lapakgame`, build command `npm run build:cloudflare`, dan deploy command `npx wrangler deploy`.

Setelah itu, setiap unggahan ke cabang `main` ikut memperbarui web. Satu file maksimal 25 MB; build berhenti dan menyebutkan nama filenya bila ada yang lebih besar.

## Cara menambah game

Kode platform tidak perlu diubah. Cukup tambah satu folder.

**1. Buat folder** di `backend/games/`, misalnya `backend/games/tekan-cepat/`. Nama folder menjadi alamat game, jadi pakai huruf kecil, angka, dan tanda hubung saja.

**2. Buat `game.json`** di folder itu:

```json
{
  "judul": "Tekan Cepat",
  "deskripsi": "Tekan tombol sebanyak mungkin dalam 5 detik.",
  "kategori": "arkade",
  "sampul": "sampul.webp",
  "rasio": "16:9",
  "kontrol": {
    "keyboard": "Spasi atau Enter",
    "sentuh": "Sentuh tombolnya"
  },
  "skor": { "urutan": "tertinggi", "satuan": "tekanan" },
  "tanggalRilis": "2026-12-27"
}
```

Semua isian wajib ada. Pilihan untuk `kategori`, `rasio`, dan `skor` dijelaskan di [PRD bagian 6.2](docs/PRD.md).

**3. Buat `index.html`.** Contoh ini game lengkap yang bisa dijadikan titik awal:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Tekan Cepat</title>
    <style>
      body { margin: 0; height: 100dvh; display: grid; place-content: center; gap: 16px;
             text-align: center; font: 20px system-ui; background: #2b2d6e; color: #fff; }
      button { font: inherit; padding: 16px 32px; touch-action: manipulation; }
    </style>
  </head>
  <body>
    <p id="info">Tekan sebanyak mungkin dalam 5 detik.</p>
    <button id="tombol">Mulai</button>
    <script type="module">
      const info = document.getElementById("info");
      const tombol = document.getElementById("tombol");
      let skor = 0;
      let bermain = false;

      tombol.addEventListener("click", () => {
        if (!bermain) return mulai();
        skor += 1;
        info.textContent = `${skor} tekanan`;
      });

      function mulai() {
        skor = 0;
        bermain = true;
        info.textContent = "Tekan!";
        tombol.textContent = "Tekan";
        setTimeout(selesai, 5000);
      }

      function selesai() {
        bermain = false;
        info.textContent = `Waktu habis. ${skor} tekanan.`;
        tombol.textContent = "Main lagi";
        kirim("selesai", { skor }); // skor dikirim sekali, di akhir ronde
      }

      // ---- Penghubung ke Karyaria. Bagian ini sama untuk semua game. ----
      function kirim(jenis, data = {}) {
        parent.postMessage({ sumber: "lapakgame", versi: 1, jenis, data }, "*");
      }

      addEventListener("message", (event) => {
        if (event.source !== parent || event.data?.sumber !== "lapakgame") return;
        const { skorTerbaik } = event.data.data; // null bila belum pernah main
        if (skorTerbaik !== null && !bermain) info.textContent += ` Skor terbaikmu ${skorTerbaik}.`;
      });

      kirim("siap"); // wajib, dalam 10 detik. Tanpa ini game dianggap gagal dimuat.
    </script>
  </body>
</html>
```

**4. Buat `sampul.webp`,** ukuran 1200 x 1200. Objek utamanya di tengah, tanpa tulisan judul. Gambar PNG atau JPG bisa diubah ke WebP di https://squoosh.app.

**5. Nyalakan ulang server,** yaitu tekan Ctrl+C lalu jalankan `npm run dev` lagi. Bila game tidak muncul di katalog, terminal menuliskan alasannya.

### Sebelum game dianggap jadi

- Semua alamat file di dalam game relatif, misalnya `gambar/bola.png`, bukan `/gambar/bola.png`. Bila game dibuat dengan Vite, isi `base: "./"` di konfigurasinya.
- Game tidak memakai `localStorage` atau cookie, karena keduanya diblokir. Kirim skor lewat `selesai`.
- Tampilannya mengikuti ukuran jendela, dari lebar 320px sampai monitor lebar. Saat layar penuh, bentuk layarnya bisa berbeda dari `rasio`.
- Tepi kanan, 64 sampai 108px dari atas, dikosongkan untuk tombol keluar layar penuh.
- Tombol di tepi kiri dan kanan diberi jarak, karena kamera HP bisa menutupinya.
- Game berasio `16:9` atau `4:3` langsung terbuka mendatar di HP. Game tidak perlu memutar layarnya sendiri.
- Bisa dimainkan dengan sentuhan. Bila tidak, isi `"sentuh": null`, lalu pemain HP diberi tahu.
- Tombol panah dan Spasi memanggil `event.preventDefault()`, supaya halaman tidak ikut bergulir.
- Dicoba di laptop dan di HP.

## Cara menambah web atau app

**1. Buat folder** di `backend/karya/`, misalnya `backend/karya/kamus-bima/`. Namanya hanya huruf kecil, angka, dan tanda hubung, dan tidak boleh sama dengan nama game.

**2. Buat `karya.json`.** Contoh untuk web:

```json
{
  "jenis": "web",
  "judul": "Kamus Bima",
  "deskripsi": "Mencari arti kata Bahasa Bima.",
  "penjelasan": "Ketik satu kata, lalu artinya muncul. Bisa juga diucapkan.",
  "sampul": "sampul.webp",
  "gambar": [],
  "tautan": "https://kamus-bima.example.com",
  "tanggalRilis": "2026-12-30"
}
```

Untuk app, isi `"jenis": "app"`, lalu ganti `tautan` dengan `unduhan`:

```json
"unduhan": {
  "alamat": "https://github.com/nama/app/releases/download/v1.0/app.apk",
  "versi": "1.0",
  "ukuran": "18 MB",
  "androidMinimal": "8.0"
}
```

Simpan APK di GitHub Releases, bukan di repositori ini. Aturan lengkapnya ada di [PRD bagian 6.5](docs/PRD.md).

**3. Buat `sampul.webp`,** yaitu tangkapan layar asli. Ukurannya 1600 x 1000 untuk web dan 1080 x 2160 untuk app. Boleh ada sampai empat gambar tambahan, dan nama filenya ditulis di `gambar`.

**4. Nyalakan ulang server.** Bila karyanya tidak muncul, terminal menuliskan alasannya.

## Lisensi

[MIT](LICENSE). Kode ini boleh dipakai, diubah, dan dibagikan, asalkan pemberitahuan hak cipta dan lisensinya tetap disertakan.
