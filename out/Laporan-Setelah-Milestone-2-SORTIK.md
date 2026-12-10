# Laporan setelah Milestone 2 SORTIK

Sistem Sortir dan Katalog Elektronik  
Tim Rak, kelas 2G-TI  
Periode 22 November sampai 9 Desember 2026

## Perubahan aplikasi

### 22 sampai 26 November

Tim menambahkan unduhan PDF keuangan dan indikator stok menipis. Tim juga memperbaiki penanganan stok saat beberapa pembeli melakukan checkout bersamaan dan menyesuaikan konfigurasi Docker. [Ekspor PDF dan indikator stok](https://github.com/attaqifa/sortik-web/commit/44f043e) dan [pembaruan server](https://github.com/attaqifa/sortik-web/commit/c473130).

### 29 sampai 30 November

Pengunjung bisa membuka katalog dan denah tanpa akun. QR Toko langsung membuka halaman pencarian. Rak produk disorot pada denah, dengan ukuran petak yang menyesuaikan layar. Jika toko sudah mengatur nomornya, pengunjung dapat bertanya lewat WhatsApp. [Mode pengunjung](https://github.com/attaqifa/sortik-web/commit/da7548f) dan [QR Toko](https://github.com/attaqifa/sortik-web/commit/c438e51).

Admin bisa memasang QRIS statis milik toko. Pembeli yang memakai QRIS atau transfer mengunggah bukti bayar dari rincian pesanannya. Staf lalu memeriksa pembayaran. Di halaman operasional, batas stok menipis disamakan menjadi tiga unit atau kurang. [QRIS](https://github.com/attaqifa/sortik-web/commit/2394f52).

### 1 sampai 2 Desember

Pengguna dapat meminta tautan reset kata sandi lewat email. Halaman keranjang dan pesanan menampilkan petunjuk masuk yang lebih jelas bagi pengunjung. Pemberitahuan pesanan untuk petugas juga diperbarui. [Reset kata sandi](https://github.com/attaqifa/sortik-web/commit/10b34df) dan [akses dan pemberitahuan](https://github.com/attaqifa/sortik-web/commit/142ffc3).

### 8 sampai 9 Desember

Pesanan berjalan, selesai, dan dibatalkan kini ada di satu halaman. Staf dan admin memakai halaman operasional yang sama, dengan tindakan yang tersedia sesuai hak akses masing-masing. Tim merapikan PDF keuangan, memperbesar area sentuh di HP, dan memperbarui logo serta identitas visual SORTIK. [Riwayat pesanan](https://github.com/attaqifa/sortik-web/pull/5), [halaman operasional](https://github.com/attaqifa/sortik-web/pull/2), [PDF keuangan](https://github.com/attaqifa/sortik-web/pull/3), dan [identitas visual](https://github.com/attaqifa/sortik-web/pull/13).

Halaman Keuangan menampilkan grafik arus kas bulanan. Ringkasan pendapatan menghitung pesanan lunas dan mengecualikan pesanan yang dibatalkan.

## Status demo dan dokumentasi

Pada 9 Desember, beranda dan katalog publik dapat dibuka. Di instalasi lokal, akun pembeli, staf, dan admin berhasil masuk. Satu pesanan simulasi dibuat dan bukti bayarnya diunggah. Staf mengonfirmasi pembayaran lalu menuntaskan pesanan tersebut. Ekspor CSV dan PDF serta unduhan QR Toko juga berhasil diuji secara lokal. [Demo SORTIK](https://sortik.attaq.my.id/).

Buku manual memuat cara masuk, fitur tiap peran, alur pesanan, dan langkah saat menemui masalah. Ada 21 tangkapan layar aplikasi. [Buku Manual PDF](pdf/Buku-Manual-SORTIK.pdf) dan [Buku Manual Markdown](pdf/Buku-Manual-SORTIK.md).

Login akun uji dan pengiriman email reset di demo publik masih perlu diperiksa. Dua tindak lanjut dari Milestone 2 juga masih terbuka, yaitu menguji pencarian rak bersama pengguna dan menetapkan prosedur pengembalian dana.

## Rujukan

- Laporan Kemajuan PBL SIM SORTIK untuk pembaruan 22 November sampai 2 Desember 2026.
- Laporan Milestone 2 SORTIK, Bab 4 dan 5 untuk masukan dan tindak lanjut.
