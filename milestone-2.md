# Laporan Milestone 2 SORTIK

SORTIK (Sistem Sortir dan Katalog Elektronik) adalah aplikasi web untuk satu toko elektronik. Laporan ini menggambarkan posisi proyek kami pada minggu ke-12.

## Anggota Tim

| Nama | NIM | Peran |
| --- | --- | --- |
| Attaqi Fadhil Arifianto | 254107020039 | Project Manager |
| Aura Bintang Aprilian | 254107020062 | UI/UX Designer |
| Averose Arthur Rahman | 254107020042 | Back-End Developer |
| M. Hafidz Azki Ramadhan | 254107020077 | Front-End Developer |

Peran anggota tidak berubah dari Milestone 1. Mata kuliah yang terintegrasi adalah Manajemen Proyek, Pemrograman Berbasis Objek, Sistem Informasi Manajemen, serta Desain dan Pemrograman Web.

## Status

**Selesai.** SORTIK sudah berjalan di lingkungan lokal. Tampilan web mengambil data dari API PHP, sedangkan akun, katalog, denah, keranjang, pesanan, dan pengeluaran disimpan di PostgreSQL.

## Tindak Lanjut Milestone 1

| Masukan | Tindak Lanjut |
| --- | --- |
| Data aplikasi masih tersimpan di browser | Katalog, keranjang, dan transaksi dipindahkan ke API PHP dan PostgreSQL |
| Alur booking dan pemesanan membingungkan | Digabung menjadi satu checkout, dengan pilihan ambil atau antar yang terpisah dari pilihan transfer atau kasir |
| Tugas staf dan admin belum jelas | Staf dan admin sama-sama mengelola katalog, denah, dan antrean, sedangkan akun, pengaturan toko, dan pengeluaran dikelola admin |

## Latar Belakang

Di toko elektronik, informasi produk, stok, dan lokasi rak sering dicatat secara terpisah. Akibatnya, pembeli harus bertanya kepada staf, dan stok bisa tidak sesuai dengan catatan pesanan. Pesanan yang masuk lewat chat pribadi juga menyulitkan penyiapan barang dan pengecekan pembayaran. SORTIK menyatukan semua data tersebut dalam satu basis data dan satu alur.

Rumusan masalah:

1. Bagaimana pembeli dapat menemukan produk, stok, dan posisi rak dari satu aplikasi?
2. Bagaimana pembeli memilih cara penerimaan dan pembayaran dalam satu proses checkout?
3. Bagaimana staf dan admin menata penempatan produk, memeriksa pembayaran, dan memperbarui status pesanan?
4. Bagaimana admin memantau transaksi, piutang, dan pengeluaran toko?

## Fitur dan Batasan

Fitur utama:

1. Katalog dengan pencarian, filter kategori dan rak, detail produk, serta denah per lantai.
2. Keranjang yang tersimpan di server, checkout ambil atau antar, serta pembayaran transfer atau di kasir.
3. Pengelolaan produk, kategori, stok, dan lokasi rak, serta antrean pesanan untuk konfirmasi pembayaran.
4. Pengelolaan pengguna dan pengaturan toko oleh admin. Staf dan admin dapat melihat dan mencetak laporan keuangan, sedangkan ekspor CSV dan pencatatan pengeluaran hanya untuk admin.

Batasan proyek: pembayaran hanya melalui transfer yang dikonfirmasi petugas atau langsung di kasir, pengantaran diatur oleh toko, aplikasi berbentuk web responsif, dan data berlaku untuk satu toko.

## Kriteria Keberhasilan

- **K1:** 14 tabel PostgreSQL beserta relasi dan batasannya berjalan dengan benar.
- **K2:** hak akses pembeli, staf, dan admin terpisah.
- **K3:** katalog, keranjang, transaksi, dan stok tetap konsisten saat checkout maupun pembatalan.
- **K4:** ringkasan transaksi dan laporan keuangan sesuai dengan peran.
- **K5:** minimal 90% skenario uji fungsional lulus.

## Rancangan Sistem

SORTIK terdiri atas tiga lapisan:

- **Browser:** HTML, CSS, dan JavaScript murni, dengan halaman terpisah untuk login, pembeli, staf, dan admin.
- **PHP:** menerima permintaan melalui `/api`, memeriksa hak akses, dan menjalankan logika bisnis.
- **PostgreSQL:** menyimpan data melalui PDO dan menjaga agar stok tidak bernilai negatif.

Basis data terdiri atas 14 tabel, yaitu pengguna, login_gagal, toko, rekening, kategori, lantai, rak, area, produk, produk_foto, pesanan, pesanan_item, pengeluaran, dan keranjang. Satu rak dapat menampung banyak produk, sedangkan satu produk hanya ditempatkan di satu rak.

Perubahan desain selama pengembangan:

- **Pencarian produk:** hasil pencarian dan denah ditampilkan dalam satu halaman agar pembeli langsung mengetahui lokasi barang.
- **Checkout:** booking dan pemesanan online digabung menjadi satu formulir.
- **Antrean pesanan:** status pengerjaan dan status pembayaran ditampilkan terpisah, dilengkapi filter dan notifikasi.

## Implementasi

Teknologi yang digunakan adalah PHP 8.3, PostgreSQL, JavaScript murni, Figma untuk desain, dan Lucide untuk ikon.

Saat checkout, server mengunci data keranjang dan produk, memeriksa stok, menghitung harga setelah diskon dan ongkir, menyimpan pesanan, lalu mengosongkan keranjang. Jika ada langkah yang gagal, seluruh proses dibatalkan.

Alur status pesanan adalah **Menunggu → Diproses → Siap → Selesai**. Pembeli dapat membatalkan pesanan selama statusnya masih Menunggu dan belum lunas. Pesanan Menunggu yang belum dibayar lebih dari dua hari akan dibatalkan otomatis, lalu stoknya dikembalikan.

Dari sisi keamanan, kami menggunakan hash Argon2id untuk kata sandi, sesi di server, pembatasan percobaan login, dan prepared statement PDO.

Data awal (seed) berisi 5 akun contoh, 6 kategori, 10 produk, 1 lantai, 6 rak, 1 area, 2 rekening, 4 pesanan, dan 3 pengeluaran, dengan ongkir awal Rp10.000.

Perintah untuk menjalankan aplikasi di lokal:

```
php -S 127.0.0.1:8080 -t public backend/dev-router.php
```

## Pengujian

Pengujian dilakukan secara lokal pada 20 November 2026 dengan metode black-box. **Seluruh 16 skenario lulus.**

| ID | Skenario | Hasil |
| --- | --- | --- |
| TC-01 | Koneksi API ke basis data | Lulus |
| TC-02 | Membuka produk, kategori, dan denah | Lulus |
| TC-03 | Login tiga peran, salah peran, dan akun nonaktif | Lulus |
| TC-04 | Registrasi pembeli dan pengecekan akses | Lulus |
| TC-05 | Keranjang tetap tersimpan di sesi lain | Lulus |
| TC-06 | Checkout antar tanpa alamat ditolak | Lulus |
| TC-07 | Checkout ambil dengan bayar di kasir | Lulus |
| TC-08 | Checkout antar dengan transfer dan diskon | Lulus |
| TC-09 | Unggah bukti transfer | Lulus |
| TC-10 | Konfirmasi pembayaran dan perubahan status | Lulus |
| TC-11 | Pembatalan pesanan dan pengembalian stok | Lulus |
| TC-12 | Pembatalan otomatis pesanan kedaluwarsa | Lulus |
| TC-13 | Pencatatan dan penghapusan pengeluaran sesuai peran | Lulus |
| TC-14 | Antrean sebelum dan sesudah pembayaran | Lulus |
| TC-15 | 8 checkout bersamaan untuk stok 2 unit | Lulus |
| TC-16 | Tampilan layar lebar dan HP, ekspor CSV, dan cetak PDF | Lulus |

Pada TC-15, dari 8 checkout yang dikirim bersamaan, hanya 2 yang berhasil dan sisanya ditolak. Stok juga kembali menjadi 2 setelah pesanan dibatalkan, sehingga stok aman dari rebutan.

Temuan selama pengujian:

- **T-01:** data prototipe awalnya disimpan di browser. Sudah ditangani.
- **T-02:** checkout bersamaan bisa memperebutkan stok terakhir. Sudah ditangani dengan transaksi dan penguncian baris.
- **T-03:** laporan keuangan masih menghitung pesanan lunas yang dibatalkan toko. Prosedur refund masih perlu ditentukan.

Uji langsung dengan pengguna dan pengukuran waktu pencarian rak belum dilakukan.

## Kontribusi Anggota

| Nama | Tanggung Jawab | Bagian Demo |
| --- | --- | --- |
| Attaqi | Koordinasi proyek dan penggabungan laporan | Alur utama dan hasil uji |
| Aura | Perancangan antarmuka dan alur pengguna | Katalog, denah, dan alur pengguna |
| Averose | Basis data dan backend | Skema, API, dan transaksi stok |
| Hafidz | Antarmuka web dan integrasi API | Checkout dan halaman per peran |

Setiap anggota berkontribusi 25%.

## Risiko

| Risiko | Tingkat | Tindakan |
| --- | --- | --- |
| Lingkungan demo tidak sesuai dengan konfigurasi | Tinggi | Menyiapkan skema, seed, dan konfigurasi demo |
| Perubahan alur stok menyebabkan error pada checkout atau pembatalan | Tinggi | Menjalankan ulang uji stok dan pembatalan |
| Demo atau uji pengguna belum siap | Sedang | Menguji tiap peran dan merekam demo lokal |

## Rencana Minggu 13–16

- **Minggu 13:** uji ulang checkout, pembayaran, pembatalan, dan stok (Averose dan Hafidz).
- **Minggu 14:** uji skenario pembeli, staf, dan admin, serta mencatat waktu pencarian rak (Attaqi dan seluruh tim).
- **Minggu 15:** merapikan panduan, catatan pengujian, dan video cadangan demo (Aura dan seluruh tim).
- **Minggu 16:** finalisasi laporan dan demo alur dari produk sampai pesanan selesai (seluruh tim).

## Tautan

- Repositori GitHub: https://github.com/attaqifa/sortik-web-app
- Desain Figma: https://www.figma.com/design/jvwyuPUd9OUVZe85QIfPNY/SORTIK?node-id=204-37353

## Penggunaan AI

- Gemini dan Claude untuk membantu menyusun kerangka dan merapikan kalimat.
- Asisten kode AI sebagai referensi sintaks PHP dan SQL.
- Codex untuk menyesuaikan isi laporan dengan program dan menjalankan uji lokal.
