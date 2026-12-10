# Laporan Milestone 2 SORTIK

Sistem Sortir dan Katalog Elektronik  
Tim Rak, kelas 2G-TI  
Periode pengerjaan minggu ke-9 sampai ke-12

## Integrasi aplikasi

Tim menghubungkan antarmuka SORTIK dengan API PHP dan memindahkan penyimpanan data ke PostgreSQL pada 16 November 2026. Pada 17 November, tim memperbarui tampilan denah dan menyesuaikan tata letak untuk layar dengan ukuran berbeda. [Migrasi ke server (`e3d8f86`)](https://github.com/attaqifa/sortik-web/commit/e3d8f86) dan [pembaruan denah (`a31bca7`)](https://github.com/attaqifa/sortik-web/commit/a31bca7).

Pembeli bisa mencari produk dan melihat letak rak, menyimpan barang di keranjang, lalu memilih cara pengambilan dan pembayaran saat checkout. Setelah membuat pesanan, pembeli bisa mengunggah bukti transfer serta melihat status dan riwayatnya.

Di sisi toko, staf dapat mengelola produk dan denah, memeriksa bukti bayar, serta mengubah status pesanan dari **Menunggu** hingga **Selesai**. Admin mengelola akun dan pengaturan toko, mencatat pengeluaran, dan melihat ringkasan transaksi. Sistem mengurangi stok saat checkout berhasil dan mengembalikannya jika pesanan dibatalkan.

## Pengujian lokal 20 November 2026

Seluruh 16 skenario lulus. Pengujian mencakup hak akses tiga peran, transaksi, pembatalan, dan laporan keuangan.

Tim juga menguji delapan checkout serentak pada barang dengan stok dua unit. Dua checkout berhasil dan enam ditolak karena stok tidak cukup. Setelah pesanan uji dibatalkan, stok kembali menjadi dua unit.

## Rujukan

- Laporan Milestone 2 SORTIK, §S.2 sampai §S.4 serta Bab 5 untuk capaian dan realisasi pekerjaan.
- Laporan Milestone 2 SORTIK, Bab 4 dan Lampiran D untuk skenario serta hasil uji.
