# Laporan Milestone 1 SORTIK

Sistem Sortir dan Katalog Elektronik  
Tim Rak, kelas 2G-TI  
Periode pengerjaan minggu ke-5 sampai ke-8

## Hasil pengerjaan

Tim membuat prototipe web dengan halaman masuk dan tampilan untuk pembeli, staf, dan admin. Pembeli bisa melihat katalog dan memulai pemesanan. Staf memiliki halaman untuk menata rak, mengelola barang, dan memeriksa pesanan. Admin memiliki halaman untuk mengelola toko dan pengguna. Pada tahap ini, sebagian data masih tersimpan di peramban.

## Masukan dan tindak lanjut

| Masukan pada Milestone 1 | Perubahan menuju Milestone 2 |
| --- | --- |
| Data yang tersimpan di peramban bisa berbeda antarperangkat. | Tim memindahkan katalog, keranjang, dan transaksi ke PostgreSQL. Antarmuka mengambil datanya melalui API PHP. |
| Alur booking dan pemesanan daring sulit dibedakan. | Tim menyatukan alur checkout. Pembeli memilih ambil di toko atau antar, lalu memilih bayar di kasir atau transfer. |
| Pembagian tugas staf dan admin perlu diperjelas. | Staf dan admin menangani barang, denah, dan antrean pesanan. Admin juga mengelola akun, pengaturan toko, dan pengeluaran. |

## Rujukan

- Proposal SORTIK Kelompok 4, §7.2 Jadwal dan Milestone.
- Laporan Milestone 2 SORTIK, §S.3 Tindak Lanjut Milestone 1.
