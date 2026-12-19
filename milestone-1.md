# Laporan Milestone 1 SORTIK

SORTIK adalah singkatan dari Sistem Penyortiran Produk dan Katalog Toko Elektronik. Kami mengerjakannya untuk PBL semester 3 kelas TI-2G, Politeknik Negeri Malang, tahun akademik 2026/2027.

## Anggota tim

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

## Ringkasan kemajuan

Pada minggu ke-10 proyek berjalan sesuai jadwal. Kendala integrasi awal sudah lewat: tampilan front-end yang tadinya memakai data dummy di JavaScript mulai terhubung ke basis data 8 entitas. Selama minggu 9 dan 10 kami menyelesaikan ERD/PDM, keranjang belanja, logika checkout, dan CRUD dasar untuk produk, rak, dan stok.

## Rencana dan realisasi

| Pekerjaan | Penanggung Jawab | Status | Progres |
| --- | --- | --- | --- |
| Analisis kebutuhan dan ERD/PDM 8 entitas | Averose | Selesai | 100% |
| Wireframe, Hi-Fi UI/UX, dan prototipe Figma | Aura | Dikerjakan | 75% |
| Halaman web, katalog, dan navigasi denah rak | Hafidz | Selesai | 95% |
| Koneksi basis data, server, dan login multi-peran | Averose | Berjalan | 85% |
| Keranjang dan checkout (booking dan online) | Hafidz dan Averose | Selesai | 80% |
| Modul penataan rak staf dan dashboard admin | Hafidz | Dikerjakan | 60% |

Minggu 1–4 berjalan sesuai rencana: proposal, studi literatur, ERD awal, dan desain UI/UX selesai, dan lingkup proyek kami persempit khusus ke produk elektronik. Pada minggu 5–8 front-end selesai, tetapi masih memakai data dummy karena kami mendahulukan tampilan dan backend sedikit tertunda. Ketertinggalan itu terkejar di minggu 9–10, ketika basis data 8 entitas, CRUD, keranjang, dan checkout mulai berjalan.

## Capaian produk

Sebagian besar fitur sudah sekitar 90% dan tinggal disempurnakan.

Pembeli sudah bisa menavigasi rak dan mengecek stok, booking barang lalu membayar di toko, memesan online, serta melihat riwayat dan status pesanan. Staf bisa menata rak, memperbarui stok per rak, dan menyiapkan pesanan, tetapi hubungan detail antara pembeli dan staf belum dibuat. Admin bisa memverifikasi arus produk dan transaksi, mengelola produk, denah rak, dan hak akses, serta melihat laporan stok dan transaksi. Hubungan admin dengan peran lain masih perlu dilengkapi.

## Bukti kemajuan

- Repositori GitHub: https://github.com/attaqifa/sortik-web-app
- Desain Figma: https://www.figma.com/design/jvwyuPUd9OUVZe85QIfPNY/SORTIK?node-id=204-37353
- Tangkapan layar ada di Lampiran A laporan asli.

## Kontribusi anggota

Setiap anggota berkontribusi 25%. Attaqi menulis proposal dan laporan kemajuan, memantau progres tim, membantu anggota lain, dan ikut membangun fungsi web. Aura mendesain wireframe, UI/UX, dan prototipe, lalu mengawasi agar front-end sesuai desain. Averose menulis query SQL serta merancang basis data dan relasinya. Hafidz membangun front-end awal sesuai fitur dan desain di proposal.

## Perubahan dari proposal

Judul dan fitur utama tetap, dengan tiga penyesuaian:

1. Tujuan program dipersempit dari penyortiran gudang secara umum menjadi katalog online, navigasi rak, dan pengelolaan transaksi (booking dan pemesanan online) khusus toko elektronik.
2. ERD diperbarui dari 6 menjadi 8 entitas: Pengguna, Staff, Pesanan, Kategori, Produk, Keranjang, Toko, dan Rekening.
3. Tampilan UI/UX dirapikan dari wireframe kasar menjadi komponen yang konsisten.

## Risiko utama

| Risiko | Tingkat | Tindakan |
| --- | --- | --- |
| Data produk dan denah rak dari mitra belum lengkap | Sedang | Menyiapkan data sendiri dari foto rak sambil meminta contoh data ke mitra |
| Alur booking dan pemesanan online membingungkan pengguna | Rendah | Menyatukan keduanya dalam satu checkout dengan pilihan tipe pesanan |
| Stok per rak tidak sinkron | Rendah | Mengunci aturan pengurangan stok di server |
| Fitur lanjutan menumpuk karena inti sistem terlambat | Tinggi | Mendahulukan alur utama: navigasi rak, pemesanan, lalu verifikasi admin |
| Bug integrasi terlambat diketahui | Tinggi | Menghubungkan fitur satu per satu setiap minggu |

## Catatan dosen

Lingkup proyek sebaiknya difokuskan ke satu bisnis yang spesifik.
