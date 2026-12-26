# Lapakgame

Website yang menampung game web buatan sendiri. Rencananya ada di [PRD.md](PRD.md), tampilannya di [StyleGuide.md](StyleGuide.md), dan kemajuannya di [Tasks.md](Tasks.md).

## Menjalankan

Butuh Node.js 24 atau lebih baru. Semua perintah dijalankan dari folder ini.

```powershell
npm install
```

```powershell
npm run dev
```

Buka http://localhost:5400. Hentikan dengan Ctrl+C.

## Menjalankan hasil jadi

Membuat hasil build, lalu menyajikan web dan game dari satu server di http://localhost:4400. Matikan `npm run dev` lebih dulu, karena port-nya sama.

```powershell
npm start
```

Supaya bisa dibuka dari HP di Wi-Fi yang sama, pakai perintah ini, lalu buka alamat "Dari HP" yang muncul di terminal. Bila Windows bertanya soal firewall, izinkan untuk jaringan privat. Pakai hanya di Wi-Fi yang kamu percaya.

```powershell
npm run start:wifi
```

## Perintah lain

| Perintah | Kegunaan |
|---|---|
| `npm run cek` | Memeriksa tipe TypeScript di backend dan frontend |
| `npm test` | Menjalankan pengujian backend dan frontend |
| `npm run build` | Membuat hasil jadi frontend di `frontend/dist` |

## Susunan

- `backend/` : server Express, port 4400. Node.js menjalankan file TypeScript-nya langsung, tanpa proses build.
- `backend/games/` : satu folder per game. Aturannya ada di PRD bagian 6. Nyalakan ulang server setelah menambah atau mengubah `game.json`; game yang salah dilewati dan alasannya muncul di terminal.
- `frontend/` : tampilan React dengan Vite, port 5400. Permintaan ke `/api` dan `/games` diteruskan ke backend.
  - `src/halaman/` : satu file per halaman.
  - `src/komponen/` : bagian yang dipakai berulang, seperti tombol dan kerangka.
  - `src/gaya/` : warna, huruf, dan jarak dari StyleGuide sebagai variabel CSS.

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

Semua isian wajib ada. Pilihan untuk `kategori`, `rasio`, dan `skor` dijelaskan di [PRD bagian 6.2](PRD.md).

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

      // ---- Penghubung ke Lapakgame. Bagian ini sama untuk semua game. ----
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
- Tampilannya mengikuti ukuran jendela, dari lebar 320px sampai layar penuh.
- Bisa dimainkan dengan sentuhan. Bila tidak, isi `"sentuh": null`, lalu pemain HP diberi tahu.
- Tombol panah dan Spasi memanggil `event.preventDefault()`, supaya halaman tidak ikut bergulir.
- Dicoba di browser biasa. Panel browser di dalam aplikasi Claude tidak memuat CSS dan JavaScript game yang dikunci di iframe.
