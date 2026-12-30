# StyleGuide: Karyaria

Disetujui 30 Desember 2026. Gaya "konsol gelap" yang kamu pilih tetap dipakai: warna, huruf, dan jaraknya tidak berubah. Yang baru adalah cara menampilkan tiga jenis karya.

## 1. Konsep: konsol gelap, tiga macam layar

Karyaria tampil seperti layar utama konsol: menu di kiri, sampul berjajar di kanan. Platformnya hanya memakai abu-abu kebiruan dan putih. **Semua warna datang dari karyanya**, jadi tiap karya baru membuat halaman lebih hidup.

**Satu hal yang harus diingat orang: cahaya layar.** Setiap karya digital hidup di sebuah layar, dan layar itu memancarkan warnanya sendiri ke sekitarnya. Dulu cahaya ini hanya ada di halaman main. Sekarang cahaya itu juga membedakan jenis karya di katalog:

| Jenis | Bentuk di katalog |
|---|---|
| Game | Gambar memenuhi sampul, karena game dimainkan di sini |
| Web | Layar lebar di tengah cahayanya sendiri |
| App | Layar HP tegak di tengah cahayanya sendiri |

Orang bisa mengenali jenisnya dari bentuk, sebelum membaca tulisannya.

### Prinsip
1. **Sampul yang bicara.** Platform tidak punya warna aksen. Kalau ada warna, itu dari karyanya.
2. **Putih berarti bisa ditekan atau sedang dipilih.** Tombol utama, bingkai fokus, dan bingkai sorot memakai putih yang sama.
3. **Beda terang, bukan garis.** Bagian dipisahkan oleh tingkat gelap-terang dan jarak, tanpa bayangan dan hampir tanpa garis.
4. **Sampul tidak pernah memenuhi layar.** Ruang kosong lebih baik daripada satu sampul raksasa. Sampulnya sedikit lebih besar selama karyanya masih kurang dari empat.

## 2. Warna

| Nama | Hex | Dipakai untuk |
|---|---|---|
| Malam | `#20242E` | Latar halaman, teks di atas tombol utama |
| Rangka | `#282D39` | Menu samping, panel, kolom pencarian |
| Pilih | `#3A4152` | Menu yang aktif, tombol biasa, garis pemisah di panel |
| Terang | `#F1F3F8` | Teks utama, tombol utama, bingkai fokus |
| Redup | `#B4BCCD` | Teks pendukung |

| Pasangan | Rasio | Boleh untuk teks |
|---|---|---|
| Terang di atas Malam | 13,98 | Ya |
| Terang di atas Rangka | 12,41 | Ya |
| Terang di atas Pilih | 9,19 | Ya |
| Redup di atas Malam | 8,14 | Ya |
| Redup di atas Rangka | 7,22 | Ya |
| Redup di atas Pilih | 5,35 | Ya |

Menu aktif tidak hanya dibedakan lewat latar Pilih, tetapi juga lewat teks Terang dan huruf yang lebih tebal. Hanya ada satu tema, yaitu gelap.

Gambar "Segera hadir" dan katalog kosong adalah satu-satunya gambar milik platform: nila `#2A1BD0`, ungu `#6A5CFF`, merah muda `#FF8FC4`, dan jingga `#FF6A3D`. Warna itu tidak dipakai di tempat lain.

## 3. Huruf

**Geist** untuk semuanya. Bentuknya bersih, angkanya jelas, dan satu keluarga cukup karena yang harus menonjol adalah sampul. Berlisensi OFL, dipasang lewat Fontsource, hanya subset latin.

| Peran | Tebal | Mobile | Desktop | Tinggi baris |
|---|---|---|---|---|
| Judul halaman | 600, jarak huruf -0,025em | 28px | 36px | 1,15 |
| Angka skor | 600, jarak huruf -0,025em | 28px | 36px | 1,15 |
| Judul di gambar katalog kosong | 600, jarak huruf -0,035em | 40px | 60px | 1,02 |
| Nama situs | 600 | 18px | 18px | 1,3 |
| Subjudul | 600 | 18px | 18px | 1,35 |
| Judul karya di katalog | 500 | 16px | 16px | 1,35 |
| Isi | 400 | 16px | 16px | 1,55 |
| Keterangan | 400 | 14px | 14px | 1,45 |

Teks rata kiri. Panjang baris maksimal 65 karakter. Tidak ada label huruf besar semua.

## 4. Ukuran dan jarak

- Jarak: 4, 8, 12, 16, 24, 32, 48, 64px.
- Sudut mengikuti ukuran benda: menu dan tombol 10px, sampul 14px, panel dan area game 18px. Layar penuh 0.
- Menu samping 232px. Isi maksimal 1600px. Tepi halaman 16px di mobile, 32px di desktop.
- Target sentuh minimal 44 x 44px.
- Perubahan tata letak pada lebar 900px. Di bawah itu, menu pindah ke atas. Lajur sampul berubah pada 600px.

## 5. Tata letak

### Katalog, desktop

```
+--------------+--------------------------------------------+
| Karyaria     |  Semua karya              [ Cari karya   ] |
|              |  Kumpulan karya digital yang bisa          |
| [Semua karya]|  langsung kamu coba.                       |
|  Game        |                                            |
|  Web         |  +-----------+ +-----------+ +-----------+ |
|  App         |  |           | | +-------+ | |   +---+   | |
|              |  |   game    | | |  web  | | |   |app|   | |
|  Riwayat main|  |           | | +-------+ | |   +---+   | |
|              |  +-----------+ +-----------+ +-----------+ |
|              |  Pacuan Kuda   Judul         Judul         |
|              |  Game arkade   Web           App           |
+--------------+--------------------------------------------+
```

Semua kotak sampul sama besar. Yang berbeda hanya isinya. Ukurannya mengikuti jumlah seluruh karya, bukan jumlah hasil pencarian, supaya tata letak tidak berubah saat mengetik.

| Jumlah karya | Lebar 600px ke atas | Di bawah 600px |
|---|---|---|
| 0 | Satu gambar besar: "Karya pertama sedang dibuat" | Sama |
| 1 | Tiga lajur, maksimal 360px, sampul 4:3 | Satu sampul selebar layar, 16:9 |
| 2 atau 3 | Sama, jadi ukuran sampul tidak berubah saat karya bertambah | Dua lajur, 1:1 |
| 4 atau lebih | Sebanyak yang muat, minimal 240px, sampul 4:3 | Dua lajur, 1:1 |

### Katalog, mobile

```
Karyaria             Riwayat main
(Semua) (Game) (Web) (App)
Semua karya
Kumpulan karya digital yang bisa langsung kamu coba.
+------------------------+
|         sampul         |
+------------------------+
Pacuan Kuda
Game arkade
```

Di mobile, pilihan jenis ada di semua halaman kecuali halaman main, supaya game mendapat ruang.

### Segera hadir

```
+--------------------------------------------+
|  App segera hadir               +------+   |
|  Sambil menunggu, coba          |gambar|   |
|  gamenya dulu.                  |planet|   |
|  [Lihat game]                   |di HP |   |
+--------------------------------------------+
```

Gambar planet dari katalog kosong dipakai lagi, kali ini di dalam bentuk layarnya: layar lebar untuk Web, layar HP untuk App. Tinggi panelnya maksimal 360px. Di mobile, gambar berada di bawah teks.

### Halaman info web dan app

```
+--------------+--------------------------------------------+
|              |  +--------------------------------------+  |
|              |  | cahaya   +----------------+   cahaya |  |
|              |  |          |      layar     |          |  |
|              |  |          +----------------+          |  |
|              |  +--------------------------------------+  |
|              |  Judul                        [Buka web]   |
|              |                                            |
|              |  Penjelasan             Versi, ukuran,     |
|              |                         cara memasang      |
+--------------+--------------------------------------------+
```

Susunannya sengaja sama dengan halaman main, supaya pengunjung hanya perlu belajar satu tata letak. Panel gambarnya maksimal setengah tinggi layar.

### Halaman main

```
+--------------+--------------------------------------------+
| Karyaria     |  +--------------------------------------+  |
|              |  |                                      |  |
|  Semua karya |  |                 game                 |  |
|  Game        |  +--------------------------------------+  |
|  Web         |  Judul game     [Layar penuh] [Kembali...] |
|  App         |                                            |
|              |  Deskripsi       Skor terbaik   Cara main  |
|  Riwayat main|                  42 poin        Panah      |
+--------------+--------------------------------------------+
```

Gambar di atas untuk game mendatar. Game tegak dan persegi berada di tengah, dengan cahaya layar di kiri dan kanannya. Tinggi game dibatasi supaya tombol di bawahnya terlihat tanpa menggulir. Di mobile semuanya satu lajur.

### Layar penuh

```
+--------------------------------------------+
|                               (jeda game)  |
|                                       (x)  |
|            game sebesar layar              |
|                                            |
+--------------------------------------------+
```

Sama di HP, laptop, dan monitor. Di HP yang masih tegak, game mendatar diputar seperempat putaran.

### Riwayat
Satu panel Rangka berisi daftar baris: sampul kecil, judul, skor terbaik, skor terakhir, waktu main. Di mobile, skor turun ke bawah judul.

## 6. Komponen

**Menu.** Semua karya, Game, Web, App, lalu Riwayat main dengan jarak sedikit lebih jauh. Ketiga jenis selalu ada. Kategori game bukan bagian menu lagi, melainkan pilihan di atas daftar pada halaman Game.

**Sampul karya.** Pada web dan app, layarnya bersudut 6px dan 10px, setinggi 72% dan 84% kotaknya, di atas sampul yang sama yang dikaburkan. Tidak ada gambar tombol jendela atau bingkai HP; bentuknya sudah cukup menjelaskan. Sampul dan judulnya satu tautan. Judul paling banyak dua baris. Saat disorot atau difokus, sampul mendapat bingkai Terang 3px yang berjarak 3px, seperti pilihan di konsol. Gambar tidak membesar. Game terakhir diberi keterangan "Terakhir dimainkan".

**Cahaya layar.** Sampul yang diperbesar dan dikaburkan, dipasang di belakang layar karyanya. Kecerahannya 45% di halaman main, supaya teks Terang tetap terbaca di atas sampul putih sekalipun, dan 50% pada sampul web dan app, yang tidak ditimpa teks. Kaburnya mengikuti lebar kotak, jadi yang tersisa hanya warna. Hanya hiasan, jadi disembunyikan dari pembaca layar.

**Tombol utama.** Latar Terang, teks Malam 600. Maksimal satu per layar.

**Tombol biasa.** Latar Pilih, teks Terang 500.

**Panel pesan.** Latar Rangka, untuk kesalahan dan alamat yang tidak ditemukan. Berisi judul, satu kalimat, dan satu tombol utama.

**Layar penuh.** Tombol keluar melayang di atas game: lingkaran 44px, latar Malam 70%, ikon silang Terang. Letaknya di tepi kanan, 64px dari atas, supaya tidak menutupi tombol jeda di sudut dan jauh dari jempol. Nama lengkapnya, "Keluar layar penuh", dibaca pembaca layar dan muncul saat disorot mouse.

**Tautan lompat.** "Langsung ke isi", hanya terlihat saat difokus dengan keyboard.

**Fokus keyboard.** Garis luar Terang 3px berjarak 3px di semua tempat.

## 7. Gerak

Hanya jawaban atas tindakan: warna dan bingkai berubah dalam 120ms. Tidak ada animasi saat halaman dimuat atau digulir. Bila perangkat meminta gerak dikurangi, perubahannya langsung.

## 8. Sampul

**Web:** tangkapan layar 1600 x 1000px. **App:** tangkapan layar 1080 x 2160px. Keduanya WebP, maksimal 150 KB, berisi tampilan asli tanpa hiasan tambahan.

**Game:**

- 1200 x 1200px, format WebP, maksimal 150 KB.
- Objek utama berada di area tengah 55%, karena sampul dipotong persegi (1:1) maupun lebar (16:9).
- Penuhi seluruh gambar dengan warna. Warna itulah yang menjadi cahaya layar.
- Jangan menaruh judul di dalam gambar. Judul sudah ada di bawah sampul.
- Hindari latar abu-abu gelap yang menyatu dengan Malam.

## 9. Bahasa

Santai, singkat, langsung. Pakai "kamu". Huruf besar hanya di awal kalimat dan nama karya. Satu tindakan memakai satu nama di semua tempat.

| Situasi | Teks |
|---|---|
| Judul katalog | Semua karya, Game, Web, atau App |
| Kalimat pembuka di beranda | Kumpulan karya digital yang bisa langsung kamu coba. |
| Keterangan di bawah judul karya | Game arkade / Web / App |
| Katalog kosong | Karya pertama sedang dibuat. Begitu selesai, langsung bisa dicoba di sini. |
| Jenis yang belum ada isinya | App segera hadir. Sambil menunggu, coba gamenya dulu. |
| Tombolnya | Lihat game |
| Pencarian kosong | Tidak ada karya bernama "xyz". Coba kata lain atau lihat semua karya. |
| Tombol di halaman info | Buka web / Unduh APK |
| App dibuka di komputer | App ini untuk HP Android. Buka halaman ini di HP untuk memasangnya. |
| Cara memasang APK | Buka file yang sudah diunduh. Bila Android bertanya, izinkan pemasangan dari browser ini. |
| Karya tidak dikenal | Karya tidak ditemukan. Mungkin alamatnya salah ketik. |
| Riwayat kosong | Belum ada riwayat. Mainkan satu game dan skornya muncul di sini. |
| Belum ada skor | Belum ada skor. Selesaikan satu ronde untuk mencatatnya. |
| Game gagal dimuat | Game ini belum bisa dibuka. Periksa koneksi, lalu muat ulang. |
| Tombolnya | Muat ulang |
| Katalog gagal dimuat | Daftar karya tidak bisa diambil. Periksa koneksi, lalu muat ulang. |
| Alamat salah | Game tidak ditemukan. Mungkin alamatnya salah ketik. |
| Butuh keyboard | Game ini butuh keyboard. Buka di laptop untuk memainkannya. |
| Konfirmasi hapus | Hapus semua riwayat dan skor di perangkat ini? Tidak bisa dibatalkan. |
| Tombolnya | Hapus riwayat / Batal |
| Setelah dihapus | Riwayat dihapus |
| Keterangan riwayat | Skor dan riwayat hanya tersimpan di browser ini, di perangkat ini. |
| Penyimpanan diblokir | Browser ini memblokir penyimpanan, jadi riwayat hilang saat halaman ditutup. |

## 10. Yang sengaja dihindari

- **Hitam pekat dengan neon.** Sudah dipakai banyak situs game. Diganti abu-abu kebiruan tanpa aksen.
- **Warna gradasi sebagai hiasan.** Warna hanya boleh datang dari sampul.
- **Bingkai laptop dan HP tiruan.** Hampir semua situs etalase memakainya. Bentuk layar dan cahayanya sudah cukup.
- **Kotak kosong sebagai pengisi.** Itulah yang membuat tampilan lama terasa sepi.
- **Font piksel atau komik.** Mengunci kesan ke satu jenis game, padahal katalognya akan beragam.
