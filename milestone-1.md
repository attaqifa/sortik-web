# Laporan Milestone 1 SORTIK

SORTIK merupakan singkatan dari Sistem Penyortiran Produk dan Katalog Toko Elektronik. Proyek ini kami kerjakan untuk PBL semester 3 kelas TI-2G, Politeknik Negeri Malang, tahun akademik 2026/2027.

## Anggota Tim

| Nama | NIM | Peran |
| --- | --- | --- |
| Attaqi Fadhil Arifianto | 254107020039 | Project Manager & QA |
| Aura Bintang Aprilian | 254107020062 | UI/UX Designer & Front-end Support |
| Averose Arthur Rahman | 254107020042 | Back-end Developer |
| M Hafidz Azki Ramadhan | 254107020177 | Front-end Developer |

Dosen pengampu:

| Mata Kuliah | Dosen |
| --- | --- |
| Manajemen Proyek | Titis Octary Satrio, S.ST., M.MT. |
| Desain dan Pemrograman Web | Endah Septa Sintiya, S.Pd., M.Kom. |
| Basis Data Lanjut | Yoppy Yunhasnawa, S.ST., M.Sc. |
| Sistem Informasi Manajemen | Dr. Indra Dharma Wijaya, S.T., M.MT. |

## Ringkasan Kemajuan

Status proyek saat ini **on track**. Pada minggu ke-10, kami sudah berhasil melewati kendala integrasi awal. Tampilan front-end yang sebelumnya masih memakai data dummy di JavaScript sekarang mulai terhubung ke basis data dengan 8 entitas. Selama minggu 9 dan 10, kami menyelesaikan ERD/PDM 8 entitas, membuat fitur keranjang belanja, logika checkout, serta CRUD dasar untuk produk, rak, dan stok.

## Rencana dan Realisasi

| Pekerjaan | Penanggung Jawab | Status | Progres |
| --- | --- | --- | --- |
| Analisis kebutuhan dan ERD/PDM 8 entitas | Averose | Selesai | 100% |
| Wireframe, Hi-Fi UI/UX, dan prototipe Figma | Aura | Dikerjakan | 75% |
| Halaman web, katalog, dan navigasi denah rak | Hafidz | Selesai | 95% |
| Koneksi basis data, server, dan login multi-peran | Averose | Berjalan | 85% |
| Keranjang dan checkout (booking dan online) | Hafidz dan Averose | Selesai | 80% |
| Modul penataan rak staf dan dashboard admin | Hafidz | Dikerjakan | 60% |
| Uji integrasi API dan black-box testing awal | Attaqi | Dikerjakan | 60% |

Perbandingan jadwal:

- **Minggu 1–4:** proposal, studi literatur, ERD awal, dan desain UI/UX selesai sesuai rencana. Lingkup proyek kami persempit menjadi khusus produk elektronik.
- **Minggu 5–8:** front-end selesai tetapi masih memakai data dummy. Pengerjaan backend sedikit tertunda karena kami fokus ke tampilan terlebih dahulu.
- **Minggu 9–10:** basis data 8 entitas, CRUD, keranjang, dan checkout sudah berjalan, sehingga ketertinggalan backend berhasil dikejar.

## Capaian Produk

Sebagian besar fitur sudah mencapai sekitar 90% dan tinggal disempurnakan.

- **Pembeli:** navigasi rak dan cek stok, booking barang (bayar di toko), pemesanan online, serta riwayat dan status pesanan.
- **Staf:** penataan rak, pembaruan stok per rak, dan penyiapan pesanan. Hubungan detail antara pembeli dan staf masih perlu dibuat.
- **Admin:** verifikasi arus produk dan transaksi, pengelolaan produk, denah rak, dan hak akses, serta laporan stok dan transaksi. Hubungan admin dengan peran lain masih perlu dilengkapi.

## Bukti Kemajuan

- Repositori GitHub: https://github.com/attaqifa/sortik-web-app
- Desain Figma: https://www.figma.com/design/jvwyuPUd9OUVZe85QIfPNY/SORTIK?node-id=204-37353
- Tangkapan layar tersedia di Lampiran A laporan asli.

## Kontribusi Anggota

Setiap anggota berkontribusi 25%.

- **Attaqi:** menulis proposal dan laporan kemajuan, memantau progres tim, membantu anggota lain, dan ikut membangun fungsi web.
- **Aura:** mendesain wireframe, UI/UX, dan prototipe, serta mengawasi front-end agar sesuai dengan desain.
- **Averose:** menulis query SQL serta merancang basis data dan relasinya.
- **Hafidz:** membangun front-end awal sesuai fitur dan desain pada proposal.

## Perubahan dari Proposal

Judul dan fitur utama tidak berubah, tetapi ada tiga penyesuaian:

1. Tujuan program dipersempit dari penyortiran gudang secara umum menjadi katalog online, navigasi rak, dan pengelolaan transaksi (booking dan pemesanan online) khusus toko elektronik.
2. ERD yang awalnya 6 entitas diperbarui menjadi 8 entitas, yaitu Pengguna, Staff, Pesanan, Kategori, Produk, Keranjang, Toko, dan Rekening.
3. Tampilan UI/UX dirapikan dari wireframe kasar menjadi komponen yang konsisten.

## Risiko Utama

| Risiko | Tingkat | Tindakan |
| --- | --- | --- |
| Data produk dan denah rak dari mitra belum lengkap | Sedang | Menyiapkan data uji sendiri dari foto rak sambil meminta contoh data ke mitra |
| Alur booking dan pemesanan online membingungkan pengguna | Rendah | Menyatukan keduanya dalam satu checkout dengan pilihan tipe pesanan |
| Stok per rak tidak sinkron | Rendah | Mengunci aturan pengurangan stok di server dan mengujinya |
| Fitur lanjutan menumpuk karena inti sistem terlambat | Tinggi | Memprioritaskan alur utama: navigasi rak, pemesanan, lalu verifikasi admin |
| Bug integrasi terlambat diketahui | Tinggi | Menghubungkan fitur satu per satu setiap minggu dan menjalankan uji fungsional rutin |

## Catatan Dosen

Lingkup proyek sebaiknya difokuskan ke satu bisnis yang spesifik.
