# Laporan Progres SORTIK

**Sistem Sortir dan Katalog Elektronik**  
**Tim Rak · Kelas 2G-TI · Pembaruan 9 Desember 2026**

SORTIK membantu pembeli mencari barang dan letak rak, staf mengelola stok dan pesanan, serta admin memantau penjualan dan keuangan toko. Milestone 1 menghasilkan prototipe untuk tiga peran. Pada Milestone 2, prototipe terhubung ke server dan diuji secara lokal. Setelahnya, tim membuka akses katalog untuk pengunjung, menambahkan QRIS, dan menyempurnakan tampilan serta dokumentasi untuk demo.

## Setelah Milestone 1 · Prototipe menuju integrasi

Pada akhir tahap minggu ke-5 hingga ke-8, prototipe sudah memiliki halaman masuk dan tampilan dasar untuk pembeli, staf, dan admin. Pembeli dapat melihat katalog dan memulai pemesanan. Staf memiliki halaman operasional untuk penataan rak, barang, dan pesanan, sedangkan admin memiliki halaman pengelolaan toko dan pengguna. Sebagian data masih tersimpan di peramban.

| Masukan Milestone 1 | Tindak lanjut menuju Milestone 2 |
| --- | --- |
| Data di peramban dapat berbeda antarperangkat. | Katalog, keranjang, dan transaksi dipindahkan ke API PHP dan PostgreSQL. |
| Booking dan pemesanan daring sulit dibedakan. | Checkout disatukan. Pilihan ambil atau antar ditampilkan terpisah dari pilihan bayar di kasir atau transfer. |
| Tugas staf dan wewenang admin perlu diperjelas. | Staf dan admin menangani barang, denah, dan antrean pesanan. Pengguna, pengaturan toko, dan pencatatan pengeluaran dikelola admin. |

Rujukan tahap ini adalah jadwal pada Proposal SORTIK §7.2 dan catatan tindak lanjut pada Laporan Milestone 2 §S.3.

## Milestone 2 · Integrasi dan hasil uji lokal

Pada minggu ke-9 hingga ke-12, tim menghubungkan antarmuka dengan API PHP dan PostgreSQL. Migrasi tercatat pada 16 November 2026, disusul pembaruan desain denah dan tata letak responsif pada 17 November. [Migrasi ke server (`e3d8f86`)](https://github.com/attaqifa/sortik-web/commit/e3d8f86) · [Pembaruan denah (`a31bca7`)](https://github.com/attaqifa/sortik-web/commit/a31bca7)

- **Pembeli** dapat mencari produk dan rak, menyimpan keranjang di akun, memilih pengambilan dan pembayaran, mengunggah bukti transfer, serta memantau status dan riwayat.
- **Staf** dapat mengelola produk dan denah, memeriksa bukti bayar, dan memproses pesanan dari **Menunggu** hingga **Selesai**.
- **Admin** dapat mengelola akun dan pengaturan toko, mencatat pengeluaran, serta melihat ringkasan transaksi. Stok berkurang saat checkout berhasil dan kembali saat pesanan dibatalkan.

**Hasil uji 20 November 2026.** Laporan Milestone 2 mencatat **16 dari 16 skenario lokal lulus**, mencakup akses tiga peran, transaksi, pembatalan, dan laporan keuangan. Pada uji delapan checkout serentak dengan stok awal dua unit, dua checkout berhasil dan enam ditolak karena stok tidak cukup. Stok kembali menjadi dua setelah pesanan uji dibatalkan. Rujukan hasil uji adalah Laporan Milestone 2 Bab 4 dan Lampiran D.

## Setelah Milestone 2 · Penyempurnaan menuju demo akhir

| Periode | Perubahan yang diselesaikan |
| --- | --- |
| 22–26 November | Menambahkan unduhan PDF keuangan dan indikator stok menipis. Menyempurnakan penanganan stok saat checkout serentak serta konfigurasi Docker untuk menjalankan aplikasi. [Ekspor PDF dan indikator stok](https://github.com/attaqifa/sortik-web/commit/44f043e) · [Pembaruan server](https://github.com/attaqifa/sortik-web/commit/c473130) |
| 29–30 November | Membuka katalog dan denah bagi pengunjung tanpa akun. Menambahkan QR Toko yang menuju pencarian, menyorot rak pada denah, dan menyediakan tautan WhatsApp bila nomor toko tersedia. Menambahkan QRIS statis, merapikan unggahan bukti bayar, serta menyamakan batas stok menipis menjadi tiga unit atau kurang. [Mode pengunjung](https://github.com/attaqifa/sortik-web/commit/da7548f) · [QR Toko](https://github.com/attaqifa/sortik-web/commit/c438e51) · [QRIS](https://github.com/attaqifa/sortik-web/commit/2394f52) |
| 1–2 Desember | Menambahkan reset kata sandi lewat email. Memperjelas ajakan masuk pada halaman keranjang dan pesanan serta memperbarui pemberitahuan pesanan untuk petugas. [Reset kata sandi](https://github.com/attaqifa/sortik-web/commit/10b34df) · [Akses dan pemberitahuan](https://github.com/attaqifa/sortik-web/commit/142ffc3) |
| 8–9 Desember | Menggabungkan pesanan berjalan, selesai, dan dibatalkan dalam satu halaman. Menyatukan halaman operasional staf dan admin dengan kontrol sesuai peran, merapikan PDF keuangan, memperbesar area sentuh di HP, serta memperbarui logo dan identitas visual SORTIK. [Riwayat pesanan](https://github.com/attaqifa/sortik-web/pull/5) · [Halaman operasional](https://github.com/attaqifa/sortik-web/pull/2) · [PDF keuangan](https://github.com/attaqifa/sortik-web/pull/3) · [Identitas visual](https://github.com/attaqifa/sortik-web/pull/13) |

Masukan tentang denah ditindaklanjuti dengan sorotan rak dan ukuran petak yang menyesuaikan layar. Pada halaman Keuangan, ringkasan dilengkapi grafik arus kas bulanan. Pendapatan pada versi terbaru menghitung pesanan lunas yang masih berlaku.

## Status per 9 Desember 2026

- **Terverifikasi.** Beranda dan katalog publik dapat dibuka. Pada instalasi lokal, pembeli, staf, dan admin berhasil masuk. Satu pesanan simulasi berhasil dibuat, diunggah buktinya, dikonfirmasi staf, dan diselesaikan. Ekspor CSV dan PDF serta unduhan QR Toko juga berhasil diuji secara lokal. [Demo SORTIK](https://sortik.attaq.my.id/)
- **Dokumentasi selesai.** Buku manual mencakup cara masuk, fitur utama tiap peran, alur pesanan, dan pemecahan masalah, dengan 21 tangkapan layar. [Buku Manual PDF](pdf/Buku-Manual-SORTIK.pdf) · [Buku Manual Markdown](pdf/Buku-Manual-SORTIK.md)
- **Validasi lanjutan.** Catatan saat ini belum memuat verifikasi login akun uji dan pengiriman email reset pada demo publik. Evaluasi pencarian rak bersama pengguna dan prosedur pengembalian dana masih menjadi tindak lanjut dari Laporan Milestone 2.

**Rujukan dokumen tim**  
Proposal SORTIK Kelompok 4 §7.2, Laporan Milestone 2 SORTIK §§S.2–S.4 dan Bab 4–5, serta Laporan Kemajuan PBL SIM SORTIK untuk revisi 22 November–2 Desember 2026.
