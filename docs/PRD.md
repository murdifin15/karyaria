# PRD: Lapakgame

Status: disetujui 26 Desember 2026, MVP selesai 27 Desember 2026. Terakhir diperbarui 27 Desember 2026.

## 1. Ringkasan

Lapakgame adalah website yang menampung game web buatan sendiri. Pengunjung membuka web, memilih game, lalu langsung main di browser tanpa instal dan tanpa daftar.

Yang dibangun sekarang adalah **platformnya**. Game sungguhan menyusul satu per satu. Karena itu keberhasilan versi pertama diukur dari satu hal: seberapa mudah game baru dipasang tanpa mengubah kode platform.

## 2. Tujuan

1. Pemain bisa mulai main maksimal 2 klik dari beranda.
2. Game baru muncul di katalog hanya dengan menambah satu folder. Tidak ada kode platform yang diubah.
3. Game yang rusak tidak ikut merusak website.
4. Proyek ini menjadi bahan belajar frontend dan backend, dengan struktur yang siap dirilis nanti.

## 3. Pengguna

| Pengguna | Kebutuhan |
|---|---|
| Pemain (umum, HP dan laptop) | Cepat menemukan game, langsung main, melihat skor terbaiknya |
| Pembuat game (kamu) | Memasang game baru dengan langkah yang jelas dan sama setiap kali |

Asumsi yang dipakai: pemain umum semua umur, tampilan berbahasa Indonesia, HP dan laptop sama penting.

## 4. Lingkup MVP

### 4.1 Katalog (`/`)
- Menampilkan semua game yang terpasang: gambar sampul, judul, kategori.
- Pencarian berdasarkan judul.
- Filter kategori. Hanya kategori yang punya game yang muncul; filter disembunyikan bila kategorinya kurang dari dua.
- Kata kunci dan kategori tersimpan di alamat URL (contoh `/?kategori=puzzle&cari=petak`), sehingga tombol kembali di browser bekerja wajar.
- Menandai game yang terakhir dimainkan.

### 4.2 Halaman main (`/main/:slug`)
- Game berjalan di dalam iframe. Game mendatar mengisi seluruh lebar halaman, dan tingginya mengikuti rasio di info gamenya selama masih muat di layar. Game tegak dan persegi selalu memakai rasionya.
- Tombol layar penuh. Game menjadi sebesar layar di HP, laptop, dan monitor apa pun. Game tegak dan persegi menjaga rasionya hanya di layar mendatar. Bila browser tidak mendukungnya, area game melebar memenuhi jendela sebagai pengganti.
- Di HP dan tablet, game berasio mendatar (`16:9` dan `4:3`) langsung terbuka layar penuh dan mendatar. Bila browser tidak bisa mengunci arah layar, game diputar dengan CSS selama HP masih tegak. Setelah pemain keluar, layar penuh tidak aktif lagi sendiri.
- Game yang butuh keyboard tidak langsung layar penuh, supaya pemberitahuannya terbaca.
- Panel info: deskripsi, cara main (keyboard dan sentuh), skor terbaik.
- Pesan jelas dan tombol muat ulang bila game tidak siap dalam 10 detik.
- Alamat game yang tidak dikenal menampilkan halaman "Game tidak ditemukan".

### 4.3 Riwayat (`/riwayat`)
- Daftar game yang pernah dimainkan: skor terbaik, skor terakhir, waktu terakhir main.
- Tombol "Hapus riwayat" dengan konfirmasi.
- Game masuk riwayat begitu selesai dibuka, sehingga game tanpa skor juga tercatat. Skor dicatat setiap satu ronde selesai.
- Game yang dicopot dari katalog tidak ditampilkan, tetapi skornya tetap disimpan bila gamenya dipasang lagi.
- Data disimpan di browser (`localStorage`). Bila browser memblokirnya, skor tetap berjalan sampai halaman ditutup. Halaman menjelaskan bahwa data hanya ada di perangkat ini.

### 4.4 Game contoh: Injak Petak
**Sudah dihapus pada 27 Desember 2026** setelah MVP selesai, karena tugasnya hanya menguji platform. Contoh game sekarang ada di panduan README.

Game sangat sederhana untuk menguji sambungan. Sembilan petak, satu menyala, pemain menginjaknya secepat mungkin selama 30 detik. Bisa dimainkan dengan sentuhan, mouse, dan tombol angka 1-9.

## 5. Di luar MVP

**Tahap 2:** login, leaderboard online, favorit, panel admin.

**Belum direncanakan:** upload oleh pengembang lain, multiplayer, iklan, pembayaran, komentar, aplikasi Android/iOS.

## 6. Aturan sambungan game

Ini bagian terpenting di dokumen ini, karena semua game nanti mengikutinya.

### 6.1 Isi folder
```
backend/games/<slug>/
  game.json      info game
  index.html     pintu masuk game
  sampul.webp    gambar sampul 1200 x 1200
  ...            file lain milik game
```
`<slug>` hanya huruf kecil, angka, dan tanda hubung. Nama folder menjadi alamat gamenya.

### 6.2 Contoh `game.json`
```json
{
  "judul": "Injak Petak",
  "deskripsi": "Injak petak yang menyala sebelum waktu habis.",
  "kategori": "refleks",
  "sampul": "sampul.webp",
  "rasio": "1:1",
  "kontrol": {
    "keyboard": "Tombol angka 1-9",
    "sentuh": "Sentuh petak yang menyala"
  },
  "skor": { "urutan": "tertinggi", "satuan": "poin" },
  "tanggalRilis": "2026-12-26"
}
```
- `kategori`: `arkade`, `puzzle`, `refleks`, `kuis`, atau `strategi`.
- `rasio`: `16:9`, `4:3`, `1:1`, atau `9:16`. Ini bentuk yang diutamakan, bukan ukuran pasti. Game harus mengikuti ukuran jendelanya.
- `sampul` harus file `.webp` di folder game itu sendiri.
- Semua isian wajib ada, dan nama isian yang tidak dikenal ditolak supaya salah ketik langsung ketahuan.
- `skor.urutan`: `tertinggi` atau `terendah` (untuk game yang mengejar waktu tercepat). Game tanpa skor mengisi `"skor": null`.
- `kontrol.keyboard` dan `kontrol.sentuh` boleh `null`. Bila `sentuh` kosong, pemain HP diberi tahu bahwa game butuh keyboard.

### 6.3 Pesan antara game dan platform
Dikirim dengan `postMessage`. Semua pesan memakai bentuk `{ sumber: "lapakgame", versi: 1, jenis, data }`.

| Arah | `jenis` | `data` | Kapan |
|---|---|---|---|
| Game ke platform | `siap` | kosong | Game selesai dimuat |
| Platform ke game | `mulai` | `{ skorTerbaik }` (angka atau `null`) | Balasan untuk `siap` |
| Game ke platform | `selesai` | `{ skor }` | Satu ronde berakhir |

### 6.4 Keamanan iframe dan fokus
- Iframe memakai `sandbox="allow-scripts"` tanpa `allow-same-origin`. Game tidak bisa menyentuh halaman platform atau datanya.
- Akibatnya, game **tidak bisa memakai `localStorage` atau cookie**. Penyimpanan skor selalu lewat platform.
- Asal pesan dari iframe seperti ini terbaca `"null"`, jadi platform memeriksa pengirim lewat `event.source`, lalu memeriksa bentuk dan isi pesannya.
- File di `/games` dikirim dengan header `Access-Control-Allow-Origin: *`, supaya game yang memakai modul JavaScript tetap bisa dimuat.
- Browser melarang game mengambil fokus sendiri sebelum disentuh pemain. Platform memfokuskan iframe setelah `siap`, jadi game cukup mendengarkan `keydown` di `document`, termasuk Enter untuk mulai.
- Panel browser di dalam aplikasi Claude tidak memuat CSS dan JavaScript game yang dikunci di iframe. Coba game di browser biasa.

## 7. Rekomendasi Stack

| Bagian | Pilihan | Alasan |
|---|---|---|
| Frontend | React + Vite + TypeScript | Populer, bahan belajar banyak, hasil perubahan langsung terlihat. TypeScript menangkap salah ketik pada data game lebih awal. |
| Navigasi | React Router | Pilihan umum untuk aplikasi React dengan beberapa halaman |
| Gaya | CSS biasa + CSS Modules | Tampilannya khusus, dan CSS dasar perlu dipahami lebih dulu daripada framework CSS |
| Backend | Node.js + Express + TypeScript | Satu bahasa dengan frontend, konsepnya mudah diikuti |
| Data MVP | File `game.json` per folder | Memasang game cukup menambah folder |
| Data tahap 2 | SQLite | Satu file tanpa server database. Dipakai saat ada akun dan leaderboard yang perlu disimpan. |
| Pemeriksa data | Zod | Bentuk `game.json` ditulis sekali, lalu dipakai untuk memeriksa isi dan menentukan tipe TypeScript |
| Pengujian | Vitest | Menyatu dengan Vite, dipakai untuk logika dan API |

**Catatan tentang SQLite:** di MVP belum ada data yang perlu disimpan server, jadi SQLite baru dipasang di tahap 2. Menyalin info game ke database sekarang hanya membuat dua sumber data yang harus dijaga sama.

**Alternatif:**
- **Next.js:** frontend dan backend jadi satu, lebih baik untuk mesin pencari. Konsepnya lebih banyak untuk pemula. Layak ditinjau ulang bila pengunjung dari Google menjadi prioritas.
- **Situs statis tanpa backend:** paling sederhana dan murah, tetapi harus dirombak saat leaderboard dibuat.

Butuh Node.js 24 atau lebih baru, karena backend menjalankan file TypeScript langsung tanpa proses build.

## 8. Susunan teknis

```
lapakgame/
  docs/        PRD, StyleGuide, dan Tasks
  backend/
    src/       server Express dan pembaca katalog
    games/     satu folder per game
  frontend/
    src/       halaman, komponen, penyimpanan lokal, penghubung game
```

| Alamat backend | Hasil |
|---|---|
| `GET /api/games` | `{ "games": [...] }`, semua game yang valid, terbaru lebih dulu |
| `GET /api/games/:slug` | Info satu game, atau 404 |
| `GET /games/:slug/*` | File game |

- Backend membaca dan memeriksa semua `game.json` saat dinyalakan. Game yang infonya salah dilewati, dan terminal menampilkan nama folder serta kesalahannya. Game lain tetap tampil.
- Saat pengembangan, Vite meneruskan `/api` dan `/games` ke backend.
- Dengan `npm start`, Express juga menyajikan hasil build frontend, sehingga cukup satu server.
- **Hosting: Cloudflare Workers.** Dipilih karena selalu menyala, file dikirim gratis tanpa batas permintaan, dan boleh untuk situs komersial. Di sana `worker.ts` menggantikan Express dengan jawaban yang sama, dan daftar game dimasukkan saat build karena Worker tidak bisa membaca folder. Setiap perubahan alamat `/api` harus dibuat di `app.ts` dan `worker.ts`.
- SQLite di tahap 2 diganti Cloudflare D1, yang juga berbasis SQLite.

## 9. Syarat kualitas

- Nyaman dari lebar layar 360px sampai desktop.
- Semua fungsi platform bisa dipakai dengan keyboard, dengan fokus yang terlihat.
- Kontras teks minimal 4,5:1.
- Skor Lighthouse beranda (mode mobile, hasil build) minimal 90 untuk Performance dan Accessibility.
- Berjalan di Chrome, Edge, Firefox, dan Safari versi terbaru. Safari belum bisa diuji di Windows, jadi perlu perangkat Apple sebelum rilis.

## 10. MVP dianggap selesai bila

1. Injak Petak bisa ditemukan, dimainkan sampai selesai, dan skornya muncul di halaman main serta riwayat setelah browser ditutup dan dibuka lagi.
2. Folder game kedua yang valid muncul di katalog setelah backend dinyalakan ulang, tanpa mengubah kode.
3. Folder game dengan `game.json` rusak tidak membuat web berhenti bekerja.
4. Game yang tidak pernah mengirim `siap` menampilkan pesan kesalahan, bukan layar kosong.
5. Syarat kualitas di bagian 9 terpenuhi, kecuali uji Safari yang dicatat terpisah.

## 11. Risiko

| Risiko | Penanganan |
|---|---|
| Katalog terlihat kosong saat gamenya baru satu | Ukuran sampul mengikuti jumlah game, dan katalog kosong punya gambar sendiri (lihat StyleGuide) |
| Aturan sambungan berubah setelah banyak game dibuat | Setiap pesan membawa nomor `versi` |
| Skor bisa dipalsukan dari browser | Tidak masalah untuk skor pribadi. Wajib dibahas sebelum leaderboard online dibuat. |
| Riwayat hilang saat data browser dihapus | Dijelaskan di halaman riwayat; akun di tahap 2 menyelesaikannya |
