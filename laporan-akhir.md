# Laporan Akhir SORTIK

SORTIK (Sistem Sortir dan Katalog Elektronik) adalah aplikasi web untuk satu toko elektronik. Pembeli memesan lewat web, staf memproses pesanan, dan admin memantau penjualan serta keuangan. Proyek ini kami kerjakan untuk PBL semester 3 kelas TI-2G, Politeknik Negeri Malang, tahun akademik 2026/2027. Laporan ini merangkum perjalanan proyek dari Milestone 1 sampai Demo Day.

## Anggota tim

| Nama | NIM | Peran |
| --- | --- | --- |
| Attaqi Fadhil Arifianto | 254107020039 | Project Manager |
| Aura Bintang Aprilian | 254107020062 | UI/UX Designer |
| Averose Arthur Rahman | 254107020042 | Back-End Developer |
| M. Hafidz Azki Ramadhan | 254107020077 | Front-End Developer |

Mata kuliah yang terintegrasi: Manajemen Proyek, Desain dan Pemrograman Web, Basis Data Lanjut, Pemrograman Berbasis Objek, dan Sistem Informasi Manajemen.

## Latar belakang

Di toko elektronik, informasi produk, stok, dan lokasi rak sering dicatat terpisah. Pembeli harus bertanya ke staf untuk tahu barang ada atau tidak dan di mana letaknya, sementara stok bisa berbeda dengan catatan pesanan. Pesanan yang masuk lewat chat pribadi juga menyulitkan penyiapan barang dan pengecekan pembayaran.

SORTIK menyatukan katalog, denah rak, keranjang, pesanan, pembayaran, dan pengeluaran dalam satu basis data, sehingga ketiga pihak melihat data yang sama.

## Rumusan masalah

1. Bagaimana pembeli menemukan produk, stok, dan posisi rak dari satu aplikasi?
2. Bagaimana pembeli memilih cara penerimaan dan pembayaran dalam satu proses checkout?
3. Bagaimana staf dan admin menata penempatan produk, memeriksa pembayaran, dan memperbarui status pesanan?
4. Bagaimana admin memantau transaksi, piutang, dan pengeluaran toko?

## Tujuan

Pembeli bisa mencari dan memesan barang sendiri tanpa harus bertanya ke staf. Staf bisa menyiapkan pesanan serta memperbarui katalog dan denah. Admin bisa mengawasi transaksi, pengeluaran, pengaturan toko, dan akun pengguna.

## Perjalanan proyek

### Milestone 1 (minggu 1–10)

Kami memulai dengan proposal, studi literatur, ERD awal, dan desain UI/UX. Atas saran dosen, lingkup proyek dipersempit dari penyortiran gudang secara umum menjadi katalog online, navigasi rak, dan pengelolaan transaksi khusus toko elektronik. ERD berkembang dari 6 menjadi 8 entitas.

Front-end selesai lebih dulu pada minggu 5–8, tetapi masih memakai data dummy di JavaScript. Backend sempat tertinggal dan baru terkejar di minggu 9–10, ketika basis data, CRUD produk, rak, dan stok, serta keranjang dan checkout mulai berjalan.

### Milestone 2 (minggu 11–12)

Seluruh data dipindahkan dari browser ke API PHP dan PostgreSQL. Booking dan pemesanan online yang sebelumnya terpisah digabung menjadi satu checkout, dengan pilihan ambil atau antar yang dipisah dari pilihan transfer atau bayar di kasir. Pembagian tugas staf dan admin juga diperjelas: keduanya mengelola katalog, denah, dan antrean pesanan, tetapi akun, pengaturan toko, dan pengeluaran hanya dikelola admin. Basis data saat itu berisi 14 tabel.

### Milestone 3 (minggu 13–17)

Kami menambahkan mode pengunjung, QR Toko, pembayaran QRIS statis, reset kata sandi lewat email, grafik arus kas, dan unduhan PDF laporan keuangan. Riwayat pesanan digabung jadi satu dan halaman operasional toko dirapikan. Basis data bertambah menjadi 16 tabel dengan tabel sesi dan berkas. Aplikasi juga di-hosting di https://sortik.attaq.my.id/ dan dipresentasikan pada Demo Day PBL minggu ke-17.

## Fitur akhir

Pembeli dapat:

- mencari dan memfilter produk menurut kategori dan rak, lalu melihat letaknya di denah per lantai;
- melihat detail produk berupa galeri foto, diskon, dan stok;
- mengisi keranjang yang tersimpan di server dan checkout dengan pilihan ambil di toko atau antar;
- membayar lewat transfer atau QRIS dengan mengunggah bukti, atau membayar di kasir;
- memantau status pesanan, membatalkan pesanan yang belum dibayar, dan melihat riwayat pesanan.

Staf dapat mengonfirmasi pembayaran dan mengubah status pesanan di antrean, mengelola produk dan kategori beserta fotonya, serta menata denah rak per lantai. Staf juga bisa melihat dan mencetak laporan keuangan.

Admin memiliki semua fitur staf. Selain itu, admin mengelola pengguna dan peran, pengaturan toko (info, ongkos kirim, rekening, logo), dan keuangan: pendapatan, piutang, pengeluaran, laba bersih, grafik enam bulan, serta ekspor CSV dan PDF.

Pengunjung tanpa akun tetap bisa membuka katalog dan denah. QR Toko yang dipindai di toko langsung membuka halaman pencarian.

## Batasan

Pembayaran dikonfirmasi manual oleh petugas atau dibayar langsung di kasir. Pengantaran diatur oleh toko. Aplikasinya berupa web responsif, dan datanya berlaku untuk satu toko.

## Rancangan sistem

SORTIK punya tiga lapisan:

| Lapisan | Teknologi | Tugas |
| --- | --- | --- |
| Browser | HTML, CSS, JavaScript murni | Halaman terpisah untuk login, pembeli, staf, dan admin |
| Server | PHP 8.3 native, API JSON di `/api` | Memeriksa hak akses, menjalankan logika bisnis, dan menghitung ulang nilai transaksi |
| Basis data | PostgreSQL melalui PDO | Menyimpan seluruh data dan menjaga agar stok tidak bernilai negatif |

Tidak ada framework maupun proses build. Desain dibuat di Figma, dan ikon memakai Lucide yang disimpan lokal. Untuk hosting, aplikasi dijalankan dengan Docker (Apache dan `mod_php`) bersama PostgreSQL.

Satu rak bisa menampung banyak produk, tetapi satu produk hanya ditempatkan di satu rak. Foto produk dan bukti pembayaran disimpan di tabel `berkas`, sehingga browser tidak menyimpan data apa pun dan akun yang sama bisa dibuka dari perangkat mana saja.

## Alur pesanan

```
Checkout ──► stok dicadangkan ──► konfirmasi bayar ──► Menunggu → Diproses → Siap → Selesai
                  │
                  └─► belum dibayar > 2 hari / dibatalkan pembeli ──► Dibatalkan (stok kembali)
```

Saat checkout, server mengunci data keranjang dan produk, memeriksa stok, menghitung harga setelah diskon dan ongkir, menyimpan pesanan, lalu mengosongkan keranjang. Kalau satu langkah gagal, seluruh proses dibatalkan. Penguncian baris ini mencegah stok terakhir terjual dua kali saat beberapa pembeli checkout bersamaan.

Pembeli bisa membatalkan pesanan selama statusnya masih Menunggu dan belum lunas. Pesanan yang belum dibayar lebih dari dua hari dibatalkan otomatis oleh cron yang berjalan setiap jam, dan stoknya dikembalikan. Pesanan lunas dihitung sebagai pendapatan, sedangkan yang belum lunas dihitung sebagai piutang.

## Keamanan

- Kata sandi di-hash dengan Argon2id. Sesi disimpan di server dengan cookie `HttpOnly` dan `SameSite=Lax`.
- Lima kali salah login menahan percobaan berikutnya selama 60 detik per email dan IP.
- Pendaftaran dibatasi per IP per jam, dan tiap pembeli maksimal punya 3 pesanan belum dibayar sekaligus agar stok tidak ditimbun.
- Peran diperiksa di server pada setiap endpoint, dan semua query memakai prepared statement.
- Unggahan diperiksa dari isi berkasnya (JPG, PNG, atau WebP, maksimal 2 MB). Bukti transfer hanya bisa dibuka oleh pemiliknya, staf, dan admin.

## Ketercapaian kriteria keberhasilan

| Kriteria | Hasil |
| --- | --- |
| Tabel PostgreSQL beserta relasi dan batasannya berjalan dengan benar | Tercapai. Relasi pesanan, item, dan produk tersimpan dengan benar. Tabel sesi dan berkas belum diperiksa secara khusus |
| Hak akses pembeli, staf, dan admin terpisah | Tercapai |
| Katalog, keranjang, transaksi, dan stok konsisten saat checkout maupun pembatalan | Tercapai. Target menemukan produk dan rak dalam kurang dari satu menit belum diukur bersama pengguna |
| Ringkasan transaksi dan laporan keuangan sesuai peran | Tercapai. Staf membaca dan mencetak laporan; admin juga mencatat pengeluaran dan mengekspor CSV |

## Temuan selama pengembangan

- **T-01:** data prototipe awalnya disimpan di browser. Sudah dipindahkan ke server.
- **T-02:** checkout bersamaan bisa memperebutkan stok terakhir. Sudah ditangani dengan transaksi dan penguncian baris.
- **T-03:** laporan keuangan sempat menghitung pesanan lunas yang dibatalkan toko. Versi terbaru tidak lagi menghitungnya, tetapi prosedur refund masih perlu disepakati dengan pengelola toko.

## Masukan dosen dan tindak lanjut

| Masukan | Tindak lanjut |
| --- | --- |
| Lingkup proyek difokuskan ke satu bisnis yang spesifik (Milestone 1) | Proyek dikhususkan untuk satu toko elektronik |
| Data masih tersimpan di browser dan alur booking membingungkan (Milestone 1) | Data dipindah ke server, booking dan pemesanan online digabung dalam satu checkout |
| Penanda pesanan Menunggu di halaman staf kurang jelas (Milestone 2) | Penanda status diperjelas |
| Tampilan penataan rak perlu dirapikan dan keuangan disajikan sebagai grafik (Milestone 2) | Sorotan rak ditambahkan pada denah, dan grafik arus kas bulanan ditambahkan |

## Kontribusi anggota

Setiap anggota berkontribusi 25%.

| Nama | Tanggung jawab | Bagian demo |
| --- | --- | --- |
| Attaqi | Koordinasi proyek, penulisan proposal dan laporan, ikut membangun fungsi web | Alur utama |
| Aura | Wireframe, UI/UX, prototipe Figma, dan alur pengguna | Katalog, denah, dan alur pengguna |
| Averose | Perancangan basis data, query SQL, dan backend | Skema, API, dan transaksi stok |
| Hafidz | Antarmuka web dan integrasi API | Checkout dan halaman per peran |

## Kesimpulan

SORTIK sudah menjadi aplikasi web untuk tiga peran yang menghubungkan katalog dan denah rak dengan keranjang, checkout, pengelolaan pesanan, dan laporan keuangan. Keempat rumusan masalah terjawab: pembeli menemukan produk dan raknya dari satu aplikasi, memilih cara penerimaan dan pembayaran dalam satu checkout, staf dan admin mengelola rak dan pesanan dari antrean yang sama, dan admin memantau pendapatan, piutang, serta pengeluaran.

Masih ada beberapa pekerjaan yang belum selesai. Waktu pencarian rak belum diukur bersama pengguna, prosedur refund belum disepakati dengan pengelola toko, dan login serta email reset di demo publik perlu dipastikan berjalan. Masukan dari Demo Day juga belum kami rekap.

## Pelajaran dan saran

Sejak data disimpan di server, perubahan pesanan dan stok jadi jauh lebih mudah dilacak. Kasus checkout bersamaan untuk stok terakhir mengajarkan kami bahwa aturan stok harus dijaga di basis data, bukan di tampilan. Dari sisi manajemen proyek, mendahulukan front-end di awal membuat backend tertinggal. Lain kali, kami akan menyambungkan front-end dan backend sejak minggu-minggu pertama.

Untuk pengembangan berikutnya, SORTIK bisa dibuka sebagai layanan untuk banyak toko, sesuai catatan di `docs/ROADMAP-PRODUK.md`. Alur pembayaran, pembatalan, dan pengembalian stok sebaiknya selalu dicek ulang pada versi yang akan didemokan.

## Tautan

- Repositori GitHub: https://github.com/attaqifa/sortik-web
- Demo publik: https://sortik.attaq.my.id/
- Desain Figma: https://www.figma.com/design/jvwyuPUd9OUVZe85QIfPNY/SORTIK?node-id=204-37353

## Penggunaan AI

- Gemini dan Claude untuk membantu menyusun kerangka dan merapikan kalimat.
- Asisten kode AI sebagai referensi sintaks PHP dan SQL.
- Codex untuk menyesuaikan isi laporan dengan program.
