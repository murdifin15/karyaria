# PRD: Karyaria

Status: disetujui dan dibangun 30 Desember 2026. Sebelumnya bernama Lapakgame (MVP selesai 27 Desember 2026).

## 1. Ringkasan

Karyaria adalah etalase karya digital buatan sendiri: game, web, dan app. Pengunjung memilih karya, lalu langsung memakainya. Game dimainkan di situs ini, web dibuka di tab baru, dan app diunduh ke HP.

Platform Lapakgame yang sudah jadi diperluas, bukan dibuat ulang. Versi pertama Karyaria berisi satu karya, yaitu Pacuan Kuda. Web dan App tampil sebagai "Segera hadir".

## 2. Tujuan

1. Pengunjung bisa mulai main maksimal 2 klik dari beranda.
2. Karya baru muncul hanya dengan menambah satu folder. Tidak ada kode platform yang diubah.
3. Karya yang rusak tidak ikut merusak website.
4. Setiap karya yang tampil bisa langsung dicoba. Proyek yang baru berupa kode tidak dipasang.
5. Proyek ini menjadi bahan belajar frontend dan backend.

## 3. Pengguna

| Pengguna | Kebutuhan |
|---|---|
| Orang umum (HP dan laptop) | Cepat menemukan karya, tahu itu apa, langsung mencobanya |
| Pembuat karya (kamu) | Memasang karya baru dengan langkah yang jelas dan sama setiap kali |

Bahasanya sehari-hari, tanpa istilah teknis. Perekrut dan klien dilayani situs portofolio, bukan Karyaria.

## 4. Lingkup

### 4.1 Katalog (`/`, `/game`, `/web`, `/app`)
- `/` menampilkan semua karya, terbaru lebih dulu. `/game`, `/web`, dan `/app` menampilkan satu jenis saja.
- Ketiga jenis selalu ada di menu. Jenis yang belum punya isi menampilkan "Segera hadir" dan tombol ke game.
- Yang terjadi saat karya diklik:

| Jenis | Saat diklik |
|---|---|
| Game | Langsung ke halaman main |
| Web | Ke halaman info, lalu tombol "Buka web" di tab baru |
| App | Ke halaman info, lalu tombol "Unduh APK" |

- Pencarian berdasarkan judul muncul bila ada minimal empat karya.
- Di `/game`, kategori game muncul bila ada minimal dua kategori yang terisi.
- Kata kunci dan kategori tersimpan di alamat URL, sehingga tombol kembali di browser bekerja wajar.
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

### 4.4 Halaman info (`/karya/:slug`), untuk web dan app
- Judul, jenis, satu kalimat deskripsi, sampul, lalu penjelasan singkat. Boleh ada sampai empat gambar tambahan.
- Satu tombol utama: "Buka web" atau "Unduh APK".
- App juga menampilkan versi, ukuran file, versi Android minimal, dan cara memasang APK.
- Di komputer, halaman app menjelaskan bahwa app ini untuk HP Android.
- Alamat yang tidak dikenal menampilkan "Karya tidak ditemukan". Slug milik game diarahkan ke halaman mainnya.

### 4.5 Game contoh: Injak Petak
**Sudah dihapus pada 27 Desember 2026** setelah MVP selesai, karena tugasnya hanya menguji platform. Contoh game sekarang ada di panduan README.

Game sangat sederhana untuk menguji sambungan. Sembilan petak, satu menyala, pemain menginjaknya secepat mungkin selama 30 detik. Bisa dimainkan dengan sentuhan, mouse, dan tombol angka 1-9.

## 5. Di luar lingkup sekarang

**Dikerjakan nanti:** domain sendiri, karya web pertama, app pertama.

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

Nilai `sumber` tetap `"lapakgame"` walau nama situsnya berganti. Menggantinya memutus semua game yang sudah jadi.

### 6.4 Keamanan iframe dan fokus
- Iframe memakai `sandbox="allow-scripts"` tanpa `allow-same-origin`. Game tidak bisa menyentuh halaman platform atau datanya.
- Akibatnya, game **tidak bisa memakai `localStorage` atau cookie**. Penyimpanan skor selalu lewat platform.
- Asal pesan dari iframe seperti ini terbaca `"null"`, jadi platform memeriksa pengirim lewat `event.source`, lalu memeriksa bentuk dan isi pesannya.
- File di `/games` dikirim dengan header `Access-Control-Allow-Origin: *`, supaya game yang memakai modul JavaScript tetap bisa dimuat.
- Browser melarang game mengambil fokus sendiri sebelum disentuh pemain. Platform memfokuskan iframe setelah `siap`, jadi game cukup mendengarkan `keydown` di `document`, termasuk Enter untuk mulai.
- Panel browser di dalam aplikasi Claude tidak memuat CSS dan JavaScript game yang dikunci di iframe. Coba game di browser biasa.

### 6.5 Karya web dan app
Game tetap di `backend/games/`. Web dan app punya folder sendiri:

```
backend/karya/<slug>/
  karya.json     info karya
  sampul.webp    tangkapan layar: web 1600 x 1000, app 1080 x 2160
  ...            gambar tambahan
```

Contoh app:
```json
{
  "jenis": "app",
  "judul": "Nama App",
  "deskripsi": "Satu kalimat tentang gunanya.",
  "penjelasan": "Beberapa kalimat untuk halaman info.",
  "sampul": "sampul.webp",
  "gambar": ["layar-1.webp"],
  "unduhan": {
    "alamat": "https://github.com/.../releases/download/v1.0/nama-app.apk",
    "versi": "1.0",
    "ukuran": "18 MB",
    "androidMinimal": "8.0"
  },
  "tanggalRilis": "2027-01-15"
}
```
- Untuk web, isi `"jenis": "web"`, dan ganti `unduhan` dengan `"tautan": "https://..."`.
- Semua alamat harus `https://`. Semua isian wajib ada, dan `gambar` boleh `[]`.
- APK disimpan di GitHub Releases, karena Cloudflare membatasi satu file maksimal 25 MB.
- Slug tidak boleh sama dengan slug game. Bila sama, karya itu dilewati dan alasannya muncul di terminal.

## 7. Rekomendasi Stack

**Untuk Karyaria, stack tidak berubah.** Yang ditambah hanya halaman dan satu jenis data, dan semuanya bisa dibuat dengan yang sudah ada. Mengganti stack berarti membuat ulang bagian game yang sudah berjalan.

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
    karya/     satu folder per web atau app
  frontend/
    src/       halaman, komponen, penyimpanan lokal, penghubung game
```

| Alamat backend | Hasil |
|---|---|
| `GET /api/karya` | `{ "karya": [...] }`, semua game, web, dan app yang valid, terbaru lebih dulu |
| `GET /api/karya/:slug` | Info satu karya, atau 404 |
| `GET /games/:slug/*` | File game, tidak berubah |
| `GET /karya/:slug/*` | Gambar milik web dan app |

`/api/karya` menggantikan `/api/games`. Setiap karya punya isian `jenis`. Untuk game, `jenis` diisi backend, jadi `game.json` tidak perlu diubah.

- Backend membaca dan memeriksa semua `game.json` dan `karya.json` saat dinyalakan. Karya yang infonya salah dilewati, dan terminal menampilkan nama folder serta kesalahannya. Karya lain tetap tampil.
- Saat pengembangan, Vite meneruskan `/api`, `/games`, dan gambar di `/karya` ke backend.
- Dengan `npm start`, Express juga menyajikan hasil build frontend, sehingga cukup satu server.
- **Hosting: Cloudflare Workers.** Dipilih karena selalu menyala, file dikirim gratis tanpa batas permintaan, dan boleh untuk situs komersial. Di sana `worker.ts` menggantikan Express dengan jawaban yang sama, dan daftar karya dimasukkan saat build karena Worker tidak bisa membaca folder. Setiap perubahan alamat `/api` harus dibuat di `app.ts` dan `worker.ts`.
- SQLite di tahap 2 diganti Cloudflare D1, yang juga berbasis SQLite.

### Yang ikut berganti nama dan yang tidak

| Bagian | Menjadi Karyaria? | Alasan |
|---|---|---|
| Nama di situs, judul tab, README, dokumen | Ya | Itulah yang dilihat orang |
| Alamat `lapakgame.murdifin15.workers.dev` dan nama Worker | Tidak | Tautan yang sudah dibagikan akan putus. Dibahas lagi saat domain dibeli. |
| Repositori GitHub dan folder proyek | Ya, `karyaria` dan `Karyaria` | Diputuskan 30 Desember 2026. Repo dan folder lama sudah dihapus |
| `sumber: "lapakgame"` pada pesan game | Tidak | Pacuan Kuda berhenti tersambung |
| `lapakgame:riwayat` di browser pemain | Tidak | Skor pemain akan hilang |
| Alamat `/main/:slug` dan `/riwayat` | Tidak | Tautan lama tetap bekerja |

Di dalam Pacuan Kuda ada satu kalimat yang menyebut "menu Lapakgame". Itu diubah di sesi Pacuan Kuda.

## 9. Syarat kualitas

- Nyaman dari lebar layar 360px sampai desktop.
- Semua fungsi platform bisa dipakai dengan keyboard, dengan fokus yang terlihat.
- Kontras teks minimal 4,5:1.
- Skor Lighthouse beranda (mode mobile, hasil build) minimal 90 untuk Performance dan Accessibility.
- Berjalan di Chrome, Edge, Firefox, dan Safari versi terbaru. Safari belum bisa diuji di Windows, jadi perlu perangkat Apple sebelum rilis.

## 10. Karyaria dianggap selesai bila

1. Nama Lapakgame tidak lagi terlihat di situs, dan alamat lama tetap membuka halaman yang benar.
2. Pacuan Kuda bisa dimainkan sampai selesai, dan skor yang tersimpan sebelum perubahan tetap ada.
3. Satu folder web dan satu folder app untuk uji muncul di katalog dan halaman info tanpa mengubah kode, lalu dihapus lagi.
4. `karya.json` yang rusak tidak membuat web berhenti bekerja.
5. `/web` dan `/app` menampilkan "Segera hadir" selama belum ada isinya.
6. Jawaban `/api` sama di Express dan di Cloudflare.
7. Syarat kualitas di bagian 9 terpenuhi, kecuali uji Safari yang dicatat terpisah.

## 11. Risiko

| Risiko | Penanganan |
|---|---|
| Etalase terlihat kosong karena karyanya baru satu | "Segera hadir" punya gambar sendiri. Penyelesaian sebenarnya adalah menambah karya; Bima-Nesia sudah online dan bisa dipasang kapan saja. |
| Situs tidak bisa dibuka lewat kuota di HP kamu, padahal lewat Wi-Fi bisa. Dugaan terkuat: jaringan itu menahan nama `workers.dev`. | Kemungkinan selesai dengan domain sendiri. Belum dibuktikan. |
| Tautan web atau APK mati | Alamatnya diperiksa saat karya dipasang |
| Android memperingatkan pengunjung saat memasang APK | Dijelaskan di halaman info |
| Aturan sambungan berubah setelah banyak game dibuat | Setiap pesan membawa nomor `versi` |
| Skor bisa dipalsukan dari browser | Tidak masalah untuk skor pribadi. Wajib dibahas sebelum leaderboard online dibuat. |
| Riwayat hilang saat data browser dihapus | Dijelaskan di halaman riwayat; akun di tahap 2 menyelesaikannya |
