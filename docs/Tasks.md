# Tasks: Karyaria

**Sekarang: tahap 13 selesai.** Tahap 0 sampai 11 dikerjakan saat namanya masih Lapakgame.

**Status: MVP selesai, 27 Desember 2026.** Uji Safari dicatat terpisah di bagian "Nanti".

Kerjakan berurutan. Centang setelah bagian "Selesai bila" terbukti, bukan setelah kodenya ditulis.

## 0. Persiapan dokumen
- [x] Buat folder proyek dengan `backend/` dan `frontend/`
- [x] Tulis `PRD.md`, `StyleGuide.md`, dan `Tasks.md`
- [x] Ketiga file disetujui

## 1. Fondasi
- [x] Siapkan backend: Express + TypeScript
- [x] Siapkan frontend: React + Vite + TypeScript
- [x] Teruskan `/api` dan `/games` dari Vite ke backend
- [x] Buat satu perintah untuk menyalakan keduanya
- [x] Buat `.gitignore` dan `README.md` berisi cara menjalankan

**Selesai bila:** satu perintah menyalakan keduanya, dan halaman frontend menampilkan jawaban dari backend.

## 2. Katalog di backend
- [x] Tentukan bentuk data game dan pemeriksa `game.json`
- [x] Baca semua folder di `backend/games/` saat server dinyalakan
- [x] Lewati game yang infonya salah dan tulis penyebabnya di terminal
- [x] Buat `GET /api/games` dan `GET /api/games/:slug`
- [x] Sajikan file game di `/games` dengan header CORS
- [x] Uji: game valid, `game.json` rusak, slug tidak valid, game tidak ditemukan

**Selesai bila:** semua uji lulus, dan satu folder rusak tidak menghilangkan game lain.

## 3. Game contoh dan penghubungnya
- [x] Buat Injak Petak: 9 petak, 30 detik, sentuh/mouse/tombol 1-9
- [x] Buat `game.json` dan sampulnya
- [x] Buat penghubung di platform: terima `siap` dan `selesai`, kirim `mulai`
- [x] Tolak pesan dari pengirim lain atau dengan bentuk yang salah
- [x] Uji penghubung, termasuk pesan yang harus ditolak

**Selesai bila:** Injak Petak di dalam iframe ber-sandbox bisa mengirim skor ke platform.

## 4. Dasar tampilan
- [x] Muat skill `frontend-design` sebelum menulis kode UI
- [x] Pasang warna, jarak, dan garis sebagai variabel CSS
- [x] Pasang Gasoek One dan Plus Jakarta Sans, subset latin saja
- [x] Buat kerangka halaman: header, navigasi, area isi
- [x] Buat tombol dan gaya fokus keyboard

**Selesai bila:** kerangka tampil benar di lebar 360px, 768px, dan 1280px.

## 5. Halaman katalog
- [x] Buat susunan lapangan engklek untuk desktop dan mobile
- [x] Buat petak game dan petak kosong
- [x] Buat pencarian dan filter kategori yang tersimpan di URL
- [x] Buat keadaan memuat, gagal memuat, dan hasil pencarian kosong
- [x] Periksa susunan dengan 1, 2, 6, 7, dan 13 game memakai data uji

**Selesai bila:** lapangan tetap utuh pada semua jumlah itu, dan data uji tidak ikut di hasil build.

## 6. Halaman main
- [x] Tampilkan game sesuai rasionya, beserta panel info
- [x] Buat layar penuh dan penggantinya bila tidak didukung
- [x] Tampilkan pesan dan tombol muat ulang bila game tidak siap dalam 10 detik
- [x] Buat halaman "Game tidak ditemukan"
- [x] Beri tahu pemain HP bila game butuh keyboard
- [x] Pindahkan fokus ke game setelah siap, supaya keyboard langsung bekerja

**Selesai bila:** Injak Petak bisa dimainkan sampai selesai dengan sentuhan dan dengan keyboard.

## 7. Skor dan riwayat
- [x] Simpan skor terbaik, skor terakhir, dan waktu main di `localStorage`
- [x] Dukung skor `tertinggi`, `terendah`, dan game tanpa skor
- [x] Tetap berjalan bila `localStorage` diblokir atau isinya rusak
- [x] Buat halaman riwayat dan "Hapus riwayat" dengan konfirmasi
- [x] Pasang gaco di katalog beserta lompatannya
- [x] Uji logika penyimpanan

**Selesai bila:** skor tetap ada setelah browser ditutup dan dibuka lagi.

## 8. Pemeriksaan akhir
- [x] Sajikan hasil build frontend dari Express
- [x] Coba semua halaman hanya dengan keyboard
- [x] Coba dengan pengaturan gerak dikurangi
- [x] Coba di HP sungguhan lewat jaringan Wi-Fi
- [x] Coba di Chrome, Edge, dan Firefox
- [x] Lighthouse mobile minimal 90 untuk Performance dan Accessibility
- [x] Kritik tampilan lewat screenshot, lalu perbaiki
- [x] Tulis panduan "Cara menambah game" di `README.md`
- [x] Pasang game kedua dengan mengikuti panduan itu tanpa mengubah kode platform, lalu hapus lagi

**Selesai bila:** kelima syarat di PRD bagian 10 terpenuhi.

## 9. Tampilan baru: konsol gelap
Mengganti tampilan lapangan engklek di tahap 4 sampai 7.
- [x] Tulis ulang `StyleGuide.md`
- [x] Ganti warna dan huruf, pindahkan kategori ke menu samping
- [x] Buat katalog sampul yang ukurannya mengikuti jumlah game, dan gambar untuk katalog kosong
- [x] Ubah halaman main (cahaya layar) dan riwayat
- [x] Hapus lapangan, gaco, dan huruf lama
- [x] Uji di Chrome, Edge, dan Firefox pada lebar 320 sampai 1920px, dengan keyboard, dan dengan Lighthouse
- [ ] Coba lagi di HP sungguhan

## 10. Siap tayang di Cloudflare
- [x] Buat Worker dengan jawaban yang sama seperti Express
- [x] Kumpulkan web dan game di folder `dist`, dan tolak file di atas 25 MB
- [x] Uji di simulasi Cloudflare lokal dengan Chrome, Edge, dan Firefox
- [x] Buat akun Cloudflare dan hubungkan ke GitHub
- [x] Tayangkan di https://lapakgame.murdifin15.workers.dev dan cek di Chrome, Edge, dan Firefox
- [ ] Cek web yang sudah tayang di HP sungguhan

## 11. Game langsung mendatar di HP
- [x] Buka layar penuh saat sampul diketuk, dan kunci arah layar bila browser mendukung
- [x] Putar game dengan CSS bila layar tetap tegak
- [x] Pindahkan tombol keluar ke sisi game
- [x] Uji sentuhan di tiruan HP dan tablet, dan pastikan laptop tidak berubah
- [x] Isi seluruh layar tanpa sisa, di HP, tablet, laptop, dan monitor lebar
- [x] Ganti tombol keluar menjadi ikon melayang, dan jaga jaraknya dari kamera HP
- [ ] Coba di HP Android sungguhan
- [ ] Coba di iPhone

**Selesai bila:** di HP yang tegak, mengetuk game di katalog langsung menampilkannya mendatar memenuhi layar.

## 12. Menjadi Karyaria

### 12.1 Dokumen
- [x] Bahas pengunjung, isi awal, dan yang terjadi saat karya diklik
- [x] Perbarui `PRD.md`, `StyleGuide.md`, dan `Tasks.md`
- [x] Ketiga file disetujui

### 12.2 Data
- [x] Buat bentuk dan pemeriksa `karya.json` untuk web dan app
- [x] Baca `backend/karya/`, gabungkan dengan game, dan tolak slug yang kembar
- [x] Ganti `/api/games` menjadi `/api/karya` di `app.ts` dan `worker.ts`
- [x] Ikutkan gambar karya di hasil build Cloudflare
- [x] Uji: karya valid, isi rusak, alamat bukan `https`, slug kembar, dan jawaban Express sama dengan Worker

**Selesai bila:** Pacuan Kuda muncul di `/api/karya` tanpa mengubah `game.json`, dan folder rusak tidak menghilangkan karya lain.

### 12.3 Nama
- [x] Ganti nama di situs, judul tab, README, dan terminal
- [x] Pertahankan `sumber: "lapakgame"`, `lapakgame:riwayat`, nama Worker, dan alamat lama
- [x] Minta sesi Pacuan Kuda mengganti kalimat "menu Lapakgame"

**Selesai bila:** skor lama masih muncul di riwayat, dan `/main/pacuan-kuda` tetap terbuka.

### 12.4 Tampilan
- [x] Muat skill `frontend-design`
- [x] Ubah menu menjadi Semua karya, Game, Web, App, dan Riwayat main
- [x] Buat sampul dengan bentuk layar untuk web dan app
- [x] Buat halaman per jenis dan "Segera hadir"
- [x] Buat halaman info web dan app
- [x] Kritik lewat screenshot, lalu perbaiki

**Selesai bila:** semua halaman sesuai StyleGuide di lebar 320, 390, 768, 1366, dan 1920px.

### 12.5 Pemeriksaan akhir
- [x] Pasang satu web dan satu app uji tanpa mengubah kode, lalu hapus lagi
- [x] Mainkan Pacuan Kuda sampai selesai, di laptop dan di tiruan HP
- [x] Coba dengan keyboard, di Chrome, Edge, dan Firefox, dan dengan Lighthouse
- [x] Tulis "Cara menambah karya" di `README.md`
- [x] Tunjukkan hasilnya, lalu minta izin commit dan push

**Selesai bila:** ketujuh syarat di PRD bagian 10 terpenuhi.

## 13. Pindah ke Vercel
- [x] Pisahkan repo: `karyaria` untuk etalase, dan `pacuan-kuda` untuk kode gamenya
- [x] Ganti program Cloudflare dengan hasil build yang hanya berisi file
- [x] Uji: data sama dengan jawaban Express, dan alamat halaman sama dengan `vercel.json`
- [x] Hubungkan repo ke Vercel, lalu tayangkan di https://karyaria-eight.vercel.app
- [x] Mainkan Pacuan Kuda sampai selesai di alamat baru, di laptop dan di tiruan HP
- [x] Buka alamat baru di HP lewat kuota
- [x] Pasang versi Pacuan Kuda terbaru
- [x] Ganti alamat situs di README kedua repo
- [x] Matikan alamat lama di Cloudflare (Worker `lapakgame` dihapus, 31 Desember 2026)

**Selesai bila:** situs terbuka di HP lewat kuota, dan push ke `main` memperbaruinya.

## Nanti (jangan dikerjakan dulu)
- Karya web pertama (Bima-Nesia sudah online) dan app pertama
- Domain sendiri, dan menguji di Safari
- Tahap 2: login, leaderboard online, favorit, panel admin, SQLite
