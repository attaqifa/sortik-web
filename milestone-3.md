# Laporan Akhir Milestone 3 SORTIK

SORTIK (Sistem Sortir dan Katalog Elektronik) adalah aplikasi web untuk satu toko elektronik. Laporan ini merupakan laporan akhir PBL kami dan melanjutkan laporan Milestone 2.

## Anggota Tim

| Nama | NIM |
| --- | --- |
| Attaqi Fadhil Arifianto | 254107020039 |
| Aura Bintang Aprilian | 254107020062 |
| Averose Arthur Rahman | 254107020042 |
| M. Hafidz Azki Ramadhan | 254107020077 |

## Latar Belakang dan Tujuan

Di toko elektronik, informasi produk, stok, dan lokasi rak sering dicatat secara terpisah. Pembeli akhirnya harus bertanya kepada staf, dan stok mudah tidak sesuai dengan pesanan. Pesanan lewat chat pribadi juga menyulitkan penyiapan barang. SORTIK menyatukan katalog, denah rak, pesanan, dan pembayaran dalam satu basis data.

Tujuan proyek ini adalah agar pembeli dapat mencari dan memesan barang secara mandiri, staf dapat menyiapkan pesanan serta memperbarui katalog dan denah, dan admin dapat mengawasi transaksi, pengeluaran, pengaturan toko, dan akun pengguna.

## Fitur dan Batasan

1. Katalog dengan pencarian, filter kategori dan rak, detail produk, serta denah per lantai.
2. Keranjang yang tersimpan di server, checkout ambil atau antar, serta pembayaran transfer atau di kasir.
3. Pengelolaan produk, kategori, stok, dan lokasi rak, serta antrean pesanan.
4. Pengelolaan pengguna dan toko oleh admin. Staf dan admin dapat melihat dan mencetak laporan keuangan.

Batasan proyek: pembayaran dikonfirmasi manual oleh petugas atau dibayar di kasir, pengantaran diatur oleh toko, aplikasi berbentuk web responsif, dan data berlaku untuk satu toko.

## Pembaruan pada Milestone 3

- **Mode pengunjung:** katalog dan denah dapat dibuka tanpa akun.
- **QR Toko:** pemindaian QR langsung membuka halaman pencarian.
- **QRIS statis:** pembeli mengunggah bukti pembayaran, lalu petugas mengonfirmasinya.
- **Reset kata sandi melalui email.**
- **Penggabungan riwayat pesanan** dan perapian halaman operasional toko.
- **Grafik arus kas** dan unduhan PDF laporan keuangan.

Basis data sekarang berjumlah 16 tabel, bertambah tabel sesi dan berkas dari 14 tabel pada Milestone 2.

## Rancangan Sistem

SORTIK tetap menggunakan tiga lapisan:

- **Browser:** HTML, CSS, dan JavaScript murni.
- **PHP 8.3:** menjalankan API di `/api`, memeriksa hak akses, dan menghitung ulang nilai transaksi.
- **PostgreSQL:** menyimpan data dan menjaga agar stok tidak bernilai negatif.

Alur status pesanan adalah **Menunggu → Diproses → Siap → Selesai**. Pesanan Menunggu yang belum dibayar lebih dari dua hari dibatalkan otomatis, lalu stoknya dikembalikan.

## Pengujian

**Uji lokal 20 November 2026:** 16 dari 16 skenario lulus (100%), melebihi target 90%. Pada uji 8 checkout bersamaan untuk stok 2 unit, hanya 2 yang berhasil dan stok kembali normal setelah pesanan dibatalkan.

**Uji lokal 9 Desember 2026:** ketiga peran berhasil login, satu pesanan simulasi diproses sampai selesai (unggah bukti, konfirmasi staf, pesanan tuntas), ekspor CSV dan PDF berjalan, dan QR Toko berhasil diunduh.

**Demo publik 10 Desember 2026:** beranda, halaman pencarian, API katalog, dan layanan kesehatan API di sortik.attaq.my.id merespons dengan normal.

Login dan pengiriman email reset kata sandi pada demo publik masih perlu diverifikasi.

## Ketercapaian Kriteria Keberhasilan

- **K1, basis data:** relasi pesanan, item, dan produk tersimpan dengan benar. Dua tabel tambahan (sesi dan berkas) belum diuji secara khusus.
- **K2, hak akses:** hak pembeli, staf, dan admin sudah terpisah dengan benar.
- **K3, transaksi dan stok:** keranjang, checkout, dan pengembalian stok berjalan. Target menemukan produk dan rak dalam waktu kurang dari satu menit belum diukur bersama pengguna.
- **K4, keuangan:** staf dapat membaca dan mencetak laporan, sedangkan admin dapat mencatat pengeluaran dan mengekspor CSV.
- **K5, kelulusan uji:** 100% skenario lulus.

## Temuan

- **T-01:** data prototipe awalnya disimpan di browser. Sudah ditangani.
- **T-02:** checkout bersamaan bisa memperebutkan stok terakhir. Sudah ditangani.
- **T-03:** laporan keuangan sempat menghitung pesanan lunas yang dibatalkan. Versi terbaru sudah tidak menghitung pesanan yang dibatalkan, tetapi prosedur refund masih perlu disepakati dengan pengelola toko.

## Masukan

Dari evaluasi Milestone 2, penanda pesanan Menunggu di halaman staf perlu dibuat lebih jelas. Dosen Desain dan Pemrograman Web juga menyarankan agar tampilan penataan rak dirapikan dan ringkasan keuangan disajikan dalam bentuk grafik. Kami menindaklanjuti masukan tersebut dengan menambahkan sorotan rak pada denah, penanda status yang lebih jelas, dan grafik arus kas bulanan.

## Logbook Kegiatan

| Minggu | Kegiatan |
| --- | --- |
| 13 (20–22 November) | Rekap uji lokal dan penambahan ekspor PDF keuangan |
| 14 (24–29 November) | Perbaikan transaksi stok, konfigurasi server, dan mode pengunjung |
| 15 (30 November–2 Desember) | QR Toko, QRIS statis, grafik arus kas, dan reset kata sandi |
| 16 (8–10 Desember) | Penyederhanaan riwayat pesanan, pembaruan logo, dan persiapan demo |
| 17 (14–18 Desember) | Demo Day PBL |

## Kontribusi Anggota

| Nama | Tanggung Jawab | Bagian Demo |
| --- | --- | --- |
| Attaqi | Koordinasi proyek dan penggabungan laporan | Alur utama dan hasil uji |
| Aura | Perancangan antarmuka dan alur pengguna | Katalog, denah, dan alur pengguna |
| Averose | Basis data dan backend | Skema, API, dan transaksi stok |
| Hafidz | Antarmuka web dan integrasi API | Checkout dan halaman per peran |

## Kesimpulan

SORTIK telah menjadi aplikasi web untuk tiga peran yang menghubungkan katalog dan denah rak dengan keranjang, checkout, pengelolaan pesanan, dan laporan keuangan. Pada Milestone 3, kami menambahkan mode pengunjung, QR Toko, QRIS, dan reset kata sandi. Seluruh skenario uji lulus.

Hal yang masih perlu dilakukan adalah mengukur waktu pencarian rak bersama pengguna, menguji login dan email reset di demo publik, serta mencatat masukan dari Demo Day.

## Pelajaran dan Saran

Penyimpanan data di server membuat perubahan pesanan dan stok lebih mudah dilacak. Uji checkout bersamaan menunjukkan pentingnya transaksi dan penguncian baris di basis data. Ke depannya, uji ulang sebaiknya selalu dijalankan pada versi yang akan didemokan, terutama untuk pembayaran, pembatalan, dan pengembalian stok.

## Tautan

- Repositori GitHub: https://github.com/attaqifa/sortik-web
- Demo publik: https://sortik.attaq.my.id/
- Desain Figma: https://www.figma.com/design/jvwyuPUd9OUVZe85QIfPNY/SORTIK?node-id=204-37353

## Penggunaan AI

- Gemini dan Claude untuk membantu menyusun kerangka dan merapikan kalimat.
- Asisten kode AI sebagai referensi sintaks PHP dan SQL.
- Codex untuk menyesuaikan isi laporan dengan program dan menjalankan uji lokal.
