# Laporan Milestone 3 SORTIK

SORTIK (Sistem Sortir dan Katalog Elektronik) adalah aplikasi web untuk satu toko elektronik. Laporan ini melanjutkan Milestone 2 dan menutup rangkaian milestone PBL kami.

## Anggota tim

| Nama | NIM |
| --- | --- |
| Attaqi Fadhil Arifianto | 254107020039 |
| Aura Bintang Aprilian | 254107020062 |
| Averose Arthur Rahman | 254107020042 |
| M. Hafidz Azki Ramadhan | 254107020077 |

## Latar belakang dan tujuan

Di toko elektronik, informasi produk, stok, dan lokasi rak sering dicatat terpisah. Pembeli harus bertanya ke staf, dan stok mudah tidak cocok dengan pesanan. Pesanan lewat chat pribadi juga menyulitkan penyiapan barang. SORTIK menyatukan katalog, denah rak, pesanan, dan pembayaran dalam satu basis data.

Dengan SORTIK, pembeli bisa mencari dan memesan barang sendiri. Staf menyiapkan pesanan serta memperbarui katalog dan denah, sementara admin mengawasi transaksi, pengeluaran, pengaturan toko, dan akun pengguna.

## Fitur dan batasan

1. Katalog dengan pencarian, filter kategori dan rak, detail produk, serta denah per lantai.
2. Keranjang yang tersimpan di server, checkout ambil atau antar, dan pembayaran transfer atau di kasir.
3. Pengelolaan produk, kategori, stok, dan lokasi rak, serta antrean pesanan.
4. Pengelolaan pengguna dan toko oleh admin. Staf dan admin bisa melihat dan mencetak laporan keuangan.

Pembayaran dikonfirmasi manual oleh petugas atau dibayar di kasir. Pengantaran diatur oleh toko, aplikasinya berupa web responsif, dan datanya berlaku untuk satu toko.

## Yang baru di Milestone 3

- Pengunjung bisa membuka katalog dan denah tanpa akun.
- Memindai QR Toko langsung membuka halaman pencarian.
- Pembayaran QRIS statis: pembeli mengunggah bukti bayar, lalu petugas mengonfirmasinya.
- Kata sandi bisa direset lewat email.
- Riwayat pesanan digabung jadi satu, dan halaman operasional toko dirapikan.
- Laporan keuangan kini punya grafik arus kas dan bisa diunduh sebagai PDF.

Basis data bertambah dari 14 menjadi 16 tabel dengan tambahan tabel sesi dan berkas.

## Rancangan sistem

SORTIK masih memakai tiga lapisan. Browser menjalankan HTML, CSS, dan JavaScript murni. PHP 8.3 menjalankan API di `/api`, memeriksa hak akses, dan menghitung ulang nilai transaksi. PostgreSQL menyimpan data dan menjaga agar stok tidak bernilai negatif.

Status pesanan berjalan dari **Menunggu → Diproses → Siap → Selesai**. Pesanan Menunggu yang belum dibayar lebih dari dua hari dibatalkan otomatis dan stoknya dikembalikan.

## Ketercapaian kriteria keberhasilan

1. **Basis data:** relasi pesanan, item, dan produk tersimpan dengan benar. Dua tabel tambahan (sesi dan berkas) belum diperiksa secara khusus.
2. **Hak akses:** hak pembeli, staf, dan admin sudah terpisah.
3. **Transaksi dan stok:** keranjang, checkout, dan pengembalian stok berjalan. Target menemukan produk dan rak dalam kurang dari satu menit belum diukur bersama pengguna.
4. **Keuangan:** staf bisa membaca dan mencetak laporan, sedangkan admin bisa mencatat pengeluaran dan mengekspor CSV.

## Temuan

- **T-01:** data prototipe awalnya disimpan di browser. Sudah ditangani.
- **T-02:** checkout bersamaan bisa memperebutkan stok terakhir. Sudah ditangani.
- **T-03:** laporan keuangan sempat menghitung pesanan lunas yang dibatalkan. Versi terbaru tidak lagi menghitungnya, tetapi prosedur refund masih perlu disepakati dengan pengelola toko.

## Masukan

Dari evaluasi Milestone 2, penanda pesanan Menunggu di halaman staf perlu dibuat lebih jelas. Dosen Desain dan Pemrograman Web juga menyarankan agar tampilan penataan rak dirapikan dan ringkasan keuangan disajikan sebagai grafik. Kami menambahkan sorotan rak pada denah, penanda status yang lebih jelas, dan grafik arus kas bulanan.

## Logbook kegiatan

| Minggu | Kegiatan |
| --- | --- |
| 13 (20–22 November) | Penambahan ekspor PDF keuangan |
| 14 (24–29 November) | Perbaikan transaksi stok, konfigurasi server, dan mode pengunjung |
| 15 (30 November–2 Desember) | QR Toko, QRIS statis, grafik arus kas, dan reset kata sandi |
| 16 (8–10 Desember) | Penyederhanaan riwayat pesanan, pembaruan logo, dan persiapan demo |
| 17 (14–18 Desember) | Demo Day PBL |

## Kontribusi anggota

| Nama | Tanggung Jawab | Bagian Demo |
| --- | --- | --- |
| Attaqi | Koordinasi proyek dan penggabungan laporan | Alur utama |
| Aura | Perancangan antarmuka dan alur pengguna | Katalog, denah, dan alur pengguna |
| Averose | Basis data dan backend | Skema, API, dan transaksi stok |
| Hafidz | Antarmuka web dan integrasi API | Checkout dan halaman per peran |

## Kesimpulan

SORTIK kini menjadi aplikasi web untuk tiga peran yang menghubungkan katalog dan denah rak dengan keranjang, checkout, pengelolaan pesanan, dan laporan keuangan. Di Milestone 3 kami menambahkan mode pengunjung, QR Toko, QRIS, dan reset kata sandi.

Masih ada tiga hal yang perlu dikerjakan: mengukur waktu pencarian rak bersama pengguna, memastikan login dan email reset berjalan di demo publik, dan mencatat masukan dari Demo Day.

## Pelajaran dan saran

Sejak data disimpan di server, perubahan pesanan dan stok jadi lebih mudah dilacak. Kasus checkout bersamaan untuk stok terakhir mengajarkan kami pentingnya transaksi dan penguncian baris di basis data. Ke depan, alur pembayaran, pembatalan, dan pengembalian stok sebaiknya selalu dicek ulang pada versi yang akan didemokan.

## Tautan

- Repositori GitHub: https://github.com/attaqifa/sortik-web
- Demo publik: https://sortik.attaq.my.id/
- Desain Figma: https://www.figma.com/design/jvwyuPUd9OUVZe85QIfPNY/SORTIK?node-id=204-37353

## Penggunaan AI

- Gemini dan Claude untuk membantu menyusun kerangka dan merapikan kalimat.
- Asisten kode AI sebagai referensi sintaks PHP dan SQL.
- Codex untuk menyesuaikan isi laporan dengan program.
