/* Beranda pembeli — sapaan + cari, pesanan berjalan, kategori, diskon, dan produk baru. */

/* ---------- sapaan + kolom cari ---------- */
const tamu = db.akun.id == null;
const jam = db.toko.jam ? ` · Buka ${esc(db.toko.jam)}` : "";

isi("hero", `<div class="heroTeks">
  <h2>${tamu ? `Cari barang di ${esc(db.toko.nama || "toko ini")}` : `Halo, ${esc(db.akun.nama.split(" ")[0])}`}</h2>
  <p>Ketik nama barangnya, harga, stok, dan raknya langsung muncul.${jam}</p>
  <form class="herocari" action="cari.html" method="get" role="search">
    <span class="ikon" data-lucide="search"></span>
    <input type="search" name="q" placeholder="Cari HP, laptop, earphone…" aria-label="Cari barang" autocomplete="off">
    <button type="submit">Cari</button>
  </form>
</div>`);

/* ---------- pengunjung: ajakan buat akun gratis ---------- */
el("tamuWrap").hidden = !tamu;
if (tamu) isi("tamuWrap", `<div class="ajak">
    <div><b>Mau pesan dari HP?</b>
    <p>Cukup nama, email, dan kata sandi.</p></div>
    <div class="aksi">
      <a class="btn primary" href="../auth/daftar.html?kembali=index.html">Daftar gratis</a>
      <a class="btn" href="${keMasuk()}">Masuk</a>
    </div>
  </div>`);

/* ---------- pesanan berjalan: strip ringkas, hanya bila ada ---------- */
const jalan = pesananku().filter(aktif).sort((a, b) => b.tanggal.localeCompare(a.tanggal));
el("berjalanWrap").hidden = !jalan.length;
isi("pesanan", jalan.slice(0, 4).map((o) => {
  const p = produkById(o.items[0].produk);
  return `<a href="pesan.html?id=${o.id}">
    <div class="thumb">${fotoHTML(p)}</div>
    <div><b>${esc(p.nama || "-")}${o.items.length > 1 ? ` + ${o.items.length - 1}` : ""}</b>
      <span class="meta"><em class="${STATUS[o.status] || ""}">${ikonStatus(o.status)}${esc(o.status)}</em>${o.lunas ? rp(o.total) : `<em class="wait">Belum dibayar</em>`}</span></div>
  </a>`;
}).join(""));

/* ---------- kategori: satu tempat saja, tautan ke Cari ---------- */
isi("kategori", db.kategori.map((k) => `<a class="cat" href="cari.html?kat=${encodeURIComponent(k.id)}">${ikonKategori(k)}<span>${esc(k.nama)}</span></a>`).join(""));

/* ---------- etalase sedang diskon: paling besar diskon dulu ---------- */
const promo = db.produk.filter((p) => p.diskon > 0).sort((a, b) => b.diskon - a.diskon);
el("promoWrap").hidden = !promo.length;
isi("promo", promo.slice(0, 8).map(kartu).join(""));

/* ---------- produk terbaru ---------- */
isi("baru", [...db.produk].reverse().slice(0, 8).map(kartu).join("")
  || pesanKosong("package", "Belum ada produk di rak.", ["cari.html", "Buka pencarian"]));
