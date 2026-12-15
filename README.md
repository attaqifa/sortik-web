<div align="center">

# SORTIK

**Sistem Sortir & Katalog Elektronik**

Aplikasi web toko elektronik untuk mengelola katalog, lokasi rak, pesanan, dan keuangan dalam satu sistem.

![PHP](https://img.shields.io/badge/PHP-8.3-777BB4?logo=php&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Tanpa framework](https://img.shields.io/badge/framework-none-2563EB)

[Fitur](#fitur) · [Teknologi](#teknologi) · [Alur Pesanan](#alur-pesanan) · [Struktur Proyek](#struktur-proyek) · [Keamanan](#keamanan) · [Hosting & Pengembangan Lokal](#hosting--pengembangan-lokal) · [Roadmap](#roadmap)

</div>

---

## Tentang

SORTIK menjawab tiga pertanyaan harian sebuah toko elektronik: **barang apa yang tersedia**, **di rak mana
letaknya**, dan **bagaimana status pesanannya**. Pembeli memesan lewat web, staff memprosesnya, dan admin
memantau penjualan serta keuangan.

Seluruh data (akun, sesi, keranjang, pesanan, foto) disimpan di server dan PostgreSQL. Browser tidak
menyimpan data apa pun, sehingga akun dan pesanan yang sama dapat dibuka dari perangkat mana pun.

## Fitur

**Pembeli**
- Pencarian dan filter produk dengan lokasi rak pada denah toko
- Detail produk: galeri foto, diskon, stok
- Keranjang, checkout (ambil di toko atau antar), unggah bukti transfer
- Pantau status pesanan, batalkan pesanan yang belum dibayar, riwayat pesanan

**Staff**
- Antrean pesanan: konfirmasi pembayaran dan ubah status
- Kelola produk dan kategori, termasuk foto
- Editor denah rak per lantai

**Admin**
- Semua fitur staff
- Keuangan: pendapatan, piutang, pengeluaran, laba bersih, grafik 6 bulan, ekspor CSV dan PDF
- Kelola pengguna dan peran
- Pengaturan toko: info, ongkos kirim, rekening, logo

## Teknologi

| Lapisan | Teknologi |
|---|---|
| Frontend | HTML, CSS, JavaScript murni (tanpa framework dan tanpa proses build) |
| Backend | PHP 8.3 native, API JSON di `/api` |
| Basis data | PostgreSQL (PDO, prepared statement) |
| Ikon | [Lucide](https://lucide.dev), disimpan lokal |

## Hosting & Pengembangan Lokal

Aplikasi ini sudah di-hosting dan dirancang untuk dijalankan melalui `Dockerfile` (Apache + `mod_php`) dengan basis data PostgreSQL.

- **Konfigurasi Hosting**: Variabel lingkungan (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_SSLMODE`, `PROXY_TEPERCAYA`, serta `RESET_*` dan `RESEND_API_KEY` untuk fitur reset kata sandi via email) diatur langsung pada dashboard layanan hosting dengan acuan `.env.example`.
- **Cron Kedaluwarsa**: Jadwalkan `backend/cron/batal_kedaluwarsa.php` setiap jam agar pesanan yang belum dibayar lebih dari 2 hari dibatalkan otomatis.
- **Pengembangan Lokal (Opsional)**: Untuk menjalankan di komputer lokal, salin `.env.example` menjadi `.env`, lalu jalankan stack Docker (`docker compose up -d db app`) atau PHP 8.3 + PostgreSQL dengan skema di `backend/db/skema.sql` (dan `backend/db/seed.sql` jika membutuhkan data contoh).

## Alur Pesanan

```
Checkout ──► stok dicadangkan ──► konfirmasi bayar ──► Menunggu → Diproses → Siap → Selesai
                  │
                  └─► belum dibayar > 2 hari / dibatalkan pembeli ──► Dibatalkan (stok kembali)
```

- Stok dikurangi saat checkout dan dilindungi penguncian baris, sehingga tidak terjual ganda.
- Pembayaran lewat transfer (unggah bukti) atau di kasir, dikonfirmasi staff atau admin.
- Pesanan yang belum dibayar dibatalkan otomatis setelah 2 hari (cron per jam). Pesanan yang dibatalkan
  tetap tercatat dengan status `Dibatalkan`.
- Pesanan lunas dihitung sebagai pendapatan, yang belum lunas sebagai piutang.

## Struktur Proyek

```
.
├── public/                  Frontend (satu-satunya folder yang disajikan web server)
│   ├── auth/                Masuk dan daftar
│   ├── user/                Halaman pembeli
│   ├── staff/               Beranda staff
│   ├── admin/               Beranda, pengguna, dan pengaturan (khusus admin)
│   ├── toko/                Halaman bersama staff & admin (teks per peran lewat [data-peran])
│   └── assets/              CSS, JS, gambar
│       └── js/core/         Klien API, state tampilan, komponen UI
├── backend/
│   ├── public/index.php     Router API
│   ├── src/                 Autentikasi, koneksi DB, dan endpoint (src/api/)
│   ├── db/                  skema.sql, seed.sql, migrasi/
│   ├── cron/                Pembatalan pesanan kedaluwarsa
│   ├── tests/               Tes balapan stok
│   └── uploads/             Kosong; unggahan disimpan di tabel berkas
├── docker/                  Konfigurasi Apache untuk image Docker
├── docs/                    Dokumen produk (roadmap)
├── Dockerfile
├── docker-compose.yml       PostgreSQL + aplikasi + Cloudflare Tunnel (opsional)
└── .env.example
```

## Keamanan

- Kata sandi di-hash dengan Argon2id; sesi memakai cookie `HttpOnly` dan `SameSite=Lax` (`Secure` di HTTPS).
- Percobaan masuk dibatasi: 5 kali salah menahan percobaan berikutnya selama 60 detik per email dan IP.
- Pendaftaran dibatasi per IP per jam, dan tiap pembeli maksimal 3 pesanan belum dibayar sekaligus,
  agar stok tidak bisa ditimbun lewat pesanan yang tidak pernah dibayar.
- Peran diperiksa di server pada setiap endpoint; permintaan pengubah data wajib JSON dan diperiksa `Origin`.
- Prepared statement untuk semua query, `esc()` untuk teks pengguna, dan Content-Security-Policy tanpa skrip inline.
- Unggahan divalidasi dari isi berkas (JPG, PNG, WebP, maks. 2 MB) dan disimpan di tabel `berkas` PostgreSQL.
  Bukti transfer hanya dapat dibuka pemiliknya, staff, dan admin.
- Hanya `public/` yang disajikan; `backend/`, `.env`, dan `.git/` berada di luarnya.

## Roadmap

Arah pengembangan produk (layanan gratis untuk banyak toko, mode tamu, dan lainnya) dicatat di
[docs/ROADMAP-PRODUK.md](docs/ROADMAP-PRODUK.md).

---

<div align="center">Dikembangkan oleh Tim SORTIK · 2026</div>
