# Laporan Milestone 2 SORTIK

SORTIK (Sistem Sortir dan Katalog Elektronik) adalah aplikasi web untuk satu toko elektronik. Laporan ini menggambarkan posisi proyek pada minggu ke-12.

## Anggota tim

| Nama | NIM | Peran |
| --- | --- | --- |
| Attaqi Fadhil Arifianto | 254107020039 | Project Manager |
| Aura Bintang Aprilian | 254107020062 | UI/UX Designer |
| Averose Arthur Rahman | 254107020042 | Back-End Developer |
| M. Hafidz Azki Ramadhan | 254107020077 | Front-End Developer |

Peran anggota sama dengan Milestone 1. Mata kuliah yang terintegrasi adalah Manajemen Proyek, Pemrograman Berbasis Objek, Sistem Informasi Manajemen, serta Desain dan Pemrograman Web.

## Status

Milestone ini selesai. SORTIK sudah berjalan di lingkungan lokal: tampilan web mengambil data dari API PHP, dan akun, katalog, denah, keranjang, pesanan, serta pengeluaran disimpan di PostgreSQL.

## Tindak lanjut Milestone 1

| Masukan | Tindak Lanjut |
| --- | --- |
| Data aplikasi masih tersimpan di browser | Katalog, keranjang, dan transaksi dipindahkan ke API PHP dan PostgreSQL |
| Alur booking dan pemesanan membingungkan | Digabung menjadi satu checkout; pilihan ambil atau antar dipisah dari pilihan transfer atau kasir |
| Tugas staf dan admin belum jelas | Staf dan admin sama-sama mengelola katalog, denah, dan antrean; akun, pengaturan toko, dan pengeluaran hanya dikelola admin |

## Latar belakang

Di toko elektronik, informasi produk, stok, dan lokasi rak sering dicatat terpisah. Pembeli jadi harus bertanya ke staf, dan stok bisa berbeda dengan catatan pesanan. Pesanan yang masuk lewat chat pribadi juga menyulitkan penyiapan barang dan pengecekan pembayaran. SORTIK menaruh semua data itu dalam satu basis data dan satu alur.

Rumusan masalah:

1. Bagaimana pembeli menemukan produk, stok, dan posisi rak dari satu aplikasi?
2. Bagaimana pembeli memilih cara penerimaan dan pembayaran dalam satu proses checkout?
3. Bagaimana staf dan admin menata penempatan produk, memeriksa pembayaran, dan memperbarui status pesanan?
4. Bagaimana admin memantau transaksi, piutang, dan pengeluaran toko?

## Fitur dan batasan

1. Katalog dengan pencarian, filter kategori dan rak, detail produk, serta denah per lantai.
2. Keranjang yang tersimpan di server, checkout ambil atau antar, dan pembayaran transfer atau di kasir.
3. Pengelolaan produk, kategori, stok, dan lokasi rak, serta antrean pesanan untuk konfirmasi pembayaran.
4. Pengelolaan pengguna dan pengaturan toko oleh admin. Staf dan admin bisa melihat dan mencetak laporan keuangan, sedangkan ekspor CSV dan pencatatan pengeluaran hanya untuk admin.

Pembayaran hanya lewat transfer yang dikonfirmasi petugas atau langsung di kasir. Pengantaran diatur oleh toko, aplikasinya berupa web responsif, dan datanya berlaku untuk satu toko.

## Kriteria keberhasilan

1. 14 tabel PostgreSQL beserta relasi dan batasannya berjalan dengan benar.
2. Hak akses pembeli, staf, dan admin terpisah.
3. Katalog, keranjang, transaksi, dan stok tetap konsisten saat checkout maupun pembatalan.
4. Ringkasan transaksi dan laporan keuangan tampil sesuai peran.

## Rancangan sistem

SORTIK punya tiga lapisan. Browser menjalankan HTML, CSS, dan JavaScript murni, dengan halaman terpisah untuk login, pembeli, staf, dan admin. PHP menerima permintaan lewat `/api`, memeriksa hak akses, dan menjalankan logika bisnis. PostgreSQL menyimpan data melalui PDO dan menjaga agar stok tidak bernilai negatif.

Basis datanya terdiri atas 14 tabel: pengguna, login_gagal, toko, rekening, kategori, lantai, rak, area, produk, produk_foto, pesanan, pesanan_item, pengeluaran, dan keranjang. Satu rak bisa menampung banyak produk, tetapi satu produk hanya ditempatkan di satu rak.

Ada tiga perubahan desain selama pengembangan. Hasil pencarian dan denah kini tampil di satu halaman supaya pembeli langsung tahu letak barang. Booking dan pemesanan online digabung menjadi satu formulir checkout. Di antrean pesanan, status pengerjaan dan status pembayaran ditampilkan terpisah, lengkap dengan filter dan notifikasi.

## Implementasi

Kami memakai PHP 8.3, PostgreSQL, JavaScript murni, Figma untuk desain, dan Lucide untuk ikon.

Saat checkout, server mengunci data keranjang dan produk, memeriksa stok, menghitung harga setelah diskon dan ongkir, menyimpan pesanan, lalu mengosongkan keranjang. Kalau satu langkah gagal, seluruh proses dibatalkan.

Status pesanan berjalan dari **Menunggu → Diproses → Siap → Selesai**. Pembeli bisa membatalkan pesanan selama statusnya masih Menunggu dan belum lunas. Pesanan Menunggu yang belum dibayar lebih dari dua hari dibatalkan otomatis dan stoknya dikembalikan.

Kata sandi disimpan dengan hash Argon2id. Sesi disimpan di server, percobaan login dibatasi, dan query memakai prepared statement PDO.

Data awal (seed) berisi 5 akun contoh, 6 kategori, 10 produk, 1 lantai, 6 rak, 1 area, 2 rekening, 4 pesanan, dan 3 pengeluaran, dengan ongkir awal Rp10.000.

Perintah untuk menjalankan aplikasi di lokal:

```
php -S 127.0.0.1:8080 -t public backend/dev-router.php
```

## Temuan

- **T-01:** data prototipe awalnya disimpan di browser. Sudah ditangani.
- **T-02:** checkout bersamaan bisa memperebutkan stok terakhir. Sudah ditangani dengan transaksi dan penguncian baris.
- **T-03:** laporan keuangan masih menghitung pesanan lunas yang dibatalkan toko. Prosedur refund masih perlu ditentukan.

## Kontribusi anggota

| Nama | Tanggung Jawab | Bagian Demo |
| --- | --- | --- |
| Attaqi | Koordinasi proyek dan penggabungan laporan | Alur utama |
| Aura | Perancangan antarmuka dan alur pengguna | Katalog, denah, dan alur pengguna |
| Averose | Basis data dan backend | Skema, API, dan transaksi stok |
| Hafidz | Antarmuka web dan integrasi API | Checkout dan halaman per peran |

Setiap anggota berkontribusi 25%.

## Risiko

| Risiko | Tingkat | Tindakan |
| --- | --- | --- |
| Lingkungan demo tidak sesuai dengan konfigurasi | Tinggi | Menyiapkan skema, seed, dan konfigurasi demo |
| Perubahan alur stok menyebabkan error pada checkout atau pembatalan | Tinggi | Memeriksa ulang alur stok dan pembatalan setiap kali ada perubahan |
| Demo belum siap | Sedang | Mencoba tiap peran dan merekam demo lokal |

## Rencana minggu 13–16

- **Minggu 13:** merapikan checkout, pembayaran, pembatalan, dan stok (Averose dan Hafidz).
- **Minggu 14:** menjalankan skenario pembeli, staf, dan admin, serta mencatat waktu pencarian rak (Attaqi dan seluruh tim).
- **Minggu 15:** merapikan panduan dan video cadangan demo (Aura dan seluruh tim).
- **Minggu 16:** finalisasi laporan dan demo alur dari produk sampai pesanan selesai (seluruh tim).

## Tautan

- Repositori GitHub: https://github.com/attaqifa/sortik-web-app
- Desain Figma: https://www.figma.com/design/jvwyuPUd9OUVZe85QIfPNY/SORTIK?node-id=204-37353

## Penggunaan AI

- Gemini dan Claude untuk membantu menyusun kerangka dan merapikan kalimat.
- Asisten kode AI sebagai referensi sintaks PHP dan SQL.
- Codex untuk menyesuaikan isi laporan dengan program.
