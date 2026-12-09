/* SORTIK — pemuatan data dari server (/api) dan sidebar.
   Tidak ada penyimpanan di browser: objek `db` hanya cache tampilan yang diisi
   ulang dari server setiap halaman dibuka. */
const PERAN = { pembeli: "Pembeli", staff: "Staff Toko", admin: "Admin Toko" };
const FOLDER = { user: "pembeli", staff: "staff", admin: "admin" };
const TUJUAN_PERAN = { pembeli: "../user/index.html", staff: "../staff/index.html", admin: "../admin/index.html" };
const folderIni = (location.pathname.match(/\/(user|staff|admin|toko)\//) || [])[1];
/* toko/ holds pages shared by staff and admin: the role is unknown (null) until the
   signed-in profile is loaded, and page text differs per role via [data-peran] */
const halamanBersama = folderIni === "toko";
let peran = halamanBersama ? null : FOLDER[folderIni] || "pembeli";
/* pages a guest (no account) may open: browse, search, and product/shelf location */
const HALAMAN_TAMU = ["index.html", "cari.html", "produk.html", "checkout.html", "pesan.html"];
/* guest-visible pages that only show a "log in first" prompt instead of their content */
const AJAKAN_MASUK = {
  "checkout.html": "Masuk dulu untuk memakai keranjang.",
  "pesan.html": "Masuk dulu untuk melihat pesananmu.",
};
const halamanIni = () => location.pathname.split("/").pop() || "index.html";
/* login link that brings the buyer back to the current page afterwards */
const keMasuk = () => "../auth/login.html?kembali=" + encodeURIComponent(halamanIni() + location.search);

/* Muat katalog dan sesi. Galat jaringan/server dilempar sebagai Error berisi pesan siap tampil. */
async function muatData() {
  const [toko, kategori, produk, rak, saya] = await Promise.all([
    api.get("/toko"), api.get("/kategori"), api.get("/produk"), api.get("/rak"), api.get("/saya"),
  ]);
  const gagal = [toko, kategori, produk, rak].find((r) => r.error);
  if (gagal) throw new Error(gagal.error);

  db.toko = toko.data;
  db.kategori = kategori.data;
  db.produk = produk.data;
  db.rak = { grid: 28, aktif: 0, lantai: rak.data.lantai };

  if (saya.status === 401) {
    if (peran !== "pembeli") {
      location.replace("../auth/login.html");
      throw new Error("Silakan masuk dulu.");
    }
    /* katalog terbuka untuk pengunjung tanpa akun; halaman akun/pesanan minta masuk dulu */
    if (!HALAMAN_TAMU.includes(halamanIni())) {
      location.replace(keMasuk());
      throw new Error("Silakan masuk dulu.");
    }
    db.akun = { id: null, nama: "Pengunjung", role: peran, email: "", telepon: "", alamat: "", avatar: "" };
    db.pesanan = []; db.keranjang = [];
    return;
  }
  if (saya.error) throw new Error(saya.error);
  const profil = saya.data.user;
  if (halamanBersama && (profil.role === "staff" || profil.role === "admin")) {
    peran = profil.role;
    document.querySelectorAll("main [data-peran]").forEach((e) => { e.hidden = e.dataset.peran !== peran; });
  }
  if (profil.role !== peran) {
    location.replace(TUJUAN_PERAN[profil.role] || TUJUAN_PERAN.pembeli);
    throw new Error("Peran akun tidak sesuai halaman.");
  }
  db.akun = { ...profil, peran };
  const [pesanan, keranjang, pengguna, keluar] = await Promise.all([
    api.get("/pesanan"), profil.role === "pembeli" ? api.get("/keranjang") : { data: [] },
    profil.role === "admin" ? api.get("/pengguna") : { data: [] },
    profil.role !== "pembeli" ? api.get("/pengeluaran") : { data: [] },
  ]);
  const salah = [pesanan, keranjang, pengguna, keluar].find((r) => r.error);
  if (salah) throw new Error(salah.error);
  db.pengguna = pengguna.data;
  db.keuangan = { pengeluaran: keluar.data };
  db.pesanan = pesanan.data;
  db.keranjang = keranjang.data;
}

/* Keranjang tersimpan di server. Tiap perubahan dikirim lebih dulu; db.keranjang hanya
   diganti dengan jawaban server. Mengembalikan { error } bila gagal. */
const perluMasuk = () => ({ error: "Masuk dulu untuk berbelanja.", masuk: true });
async function keranjangTambah(id, n = 1) {
  if (db.akun.id == null) return perluMasuk();
  const r = await api.post("/keranjang", { produk: id, tambah: n });
  if (!r.error) db.keranjang = r.data;
  return r;
}
async function keranjangAtur(id, jumlah) {
  if (db.akun.id == null) return perluMasuk();
  const r = await api.put("/keranjang/" + id, { jumlah });
  if (!r.error) db.keranjang = r.data;
  return r;
}
const nKeranjang = () => db.keranjang.reduce((n, i) => n + i.jumlah, 0);

const labelPeran = (r) => PERAN[r] || r;
const inisial = (nama) => String(nama || "?").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
/* avatar hanya dari foto; tanpa foto tampil inisial nama */
const avatarHTML = (u) => (u.avatar ? `<img src="${urlGambar(u.avatar)}" alt="">` : esc(inisial(u.nama)));
const pesananku = () => db.pesanan.filter((o) => o.pembeliId === db.akun.id);
const nTunggu = () => db.pesanan.filter((o) => o.status === "Menunggu").length;
const badgeAntrean = '<b class="badge" id="jmlAntrean"></b>';
const badgeStok = '<b class="badge" id="jmlStok"></b>';
let antreanPesanan = null;

/* menu sidebar per peran, dikelompokkan menurut fungsinya */
const MENU = {
  pembeli: [
    ["Belanja", [
      ["house", "Beranda", "index.html", "", "Beranda"],
      ["search", "Cari Produk & Rak", "cari.html", "", "Cari"],
      ["shopping-cart", "Keranjang", "checkout.html", `<b class="badge" id="jmlKeranjang"></b>`, "Keranjang"]
    ]],
    ["Pesanan", [
      ["clipboard-list", "Pesanan Saya", "pesan.html", `<b class="badge" id="jmlPesan"></b>`, "Pesanan"]
    ]]
  ],
  /* staff/admin links point across folders: shared pages live in toko/ */
  staff: [
    ["Operasional", [
      ["house", "Beranda", "../staff/index.html", "", "Beranda"],
      ["warehouse", "Tata Rak", "../toko/rak.html", "", "Rak"],
      ["package", "Kelola Barang", "../toko/produk.html", badgeStok, "Barang"]
    ]],
    ["Penjualan", [
      ["clipboard-check", "Kelola Pesanan", "../toko/pesanan.html", badgeAntrean, "Pesanan"],
      ["wallet", "Keuangan", "../toko/keuangan.html", "", "Keuangan"]
    ]]
  ],
  admin: [
    ["Operasional", [
      ["house", "Beranda", "../admin/index.html", "", "Beranda"],
      ["warehouse", "Tata Rak", "../toko/rak.html", "", "Rak"],
      ["package", "Kelola Barang", "../toko/produk.html", badgeStok, "Barang"]
    ]],
    ["Penjualan", [
      ["clipboard-check", "Kelola Pesanan", "../toko/pesanan.html", badgeAntrean, "Pesanan"],
      ["wallet", "Keuangan", "../toko/keuangan.html", "", "Keuangan"]
    ]],
    ["Administrasi", [
      ["users", "Kelola Pengguna", "../admin/pengguna.html", "", "Pengguna"],
      ["settings", "Pengaturan Toko", "../admin/pengaturan.html", "", "Pengaturan"]
    ]]
  ]
};
/* bar bawah HP hanya muat 5 tab: menu di luar daftar ini masuk lembar "Lainnya".
   Staff cukup 5 menu, jadi semuanya tampil langsung tanpa "Lainnya". */
const MENU_UTAMA = {
  admin: ["../admin/index.html", "../toko/pesanan.html", "../toko/produk.html", "../toko/rak.html"]
};
/* menu link points at the current page (hrefs may be relative or cross-folder) */
const halamanAktif = (href) => {
  const jalur = (p) => p.replace(/\/$/, "/index.html");
  return jalur(new URL(href, location.href).pathname) === jalur(location.pathname);
};

const LUCIDE = "../assets/vendor/lucide.min.js";
function muatLucide() {
  if (window.lucide) return gambarIkon();
  const s = document.createElement("script");
  s.src = LUCIDE;
  s.onload = gambarIkon;
  document.head.append(s);
}
function gambarSidebar() {
  const side = el("side");
  if (!side) return;
  const berkas = location.pathname.split("/").pop() || "index.html";
  const akun = db.akun || {};
  const tamu = db.akun && db.akun.id == null;
  const halamanAkun = peran === "pembeli" ? "akun.html" : "../toko/akun.html";
  const tautanProfil = (html) => `<a class="profil" href="${tamu ? keMasuk() : halamanAkun}" title="${tamu ? "Masuk atau daftar" : "Akun saya"}">${html}</a>`;
  /* shared toko/ page before the profile loads: no menu yet */
  const menu = MENU[peran] || [];
  const utama = MENU_UTAMA[peran];
  const lain = utama ? menu.flatMap(([, item]) => item).filter(([, , href]) => !utama.includes(href)) : [];
  /* peran di <body>: pembeli mendapat bar atas bergaya toko di layar lebar */
  if (peran) document.body.dataset.peran = peran;
  /* kotak cari cepat di bar atas pembeli (halaman Cari sudah punya kolomnya sendiri) */
  const cariCepat = peran === "pembeli" && berkas !== "cari.html"
    ? `<form class="caribar" action="cari.html" method="get" role="search"><span class="ikon" data-lucide="search"></span><input type="search" name="q" placeholder="Cari produk atau kode rak…" aria-label="Cari produk"></form>`
    : "";
  isi("side", `<a class="logo" href="${TUJUAN_PERAN[peran] || "index.html"}">
  <img src="${db.toko.logo ? urlGambar(db.toko.logo) : "../assets/img/sortik-mark.svg"}" alt="Logo toko" width="34"><span class="namatoko"><b>${esc(db.toko.nama || "SORTIK")}</b><i><img class="merek" src="../assets/img/sortik-logo.svg" alt="SORTIK" width="66" height="10"></i></span>
</a>
<nav>${menu.map(([grup, item]) => `<div class="navgrup"><span class="navjudul">${grup}</span>${item.map(([ikon, label, href, ekstra = "", singkat = label]) =>
    `<a class="${[halamanAktif(href) && "on", utama && !utama.includes(href) && "sekunder"].filter(Boolean).join(" ")}" href="${href}"${halamanAktif(href) ? ' aria-current="page"' : ""}><span class="ikon" data-lucide="${ikon}"></span><span class="lengkap">${label}</span><span class="pendek">${singkat}</span> ${ekstra}</a>`).join("")}</div>`).join("")}
${lain.length ? `<button type="button" class="lainnya${lain.some(([, , href]) => halamanAktif(href)) ? " on" : ""}" id="tombolLainnya" aria-expanded="false" aria-controls="lembarLainnya"><span class="ikon" data-lucide="layout-grid"></span><span class="pendek">Lainnya</span></button>
<div class="lembar" id="lembarLainnya" hidden><span class="navjudul">Menu lainnya</span>${lain.map(([ikon, label, href]) =>
    `<a${halamanAktif(href) ? ' class="on" aria-current="page"' : ""} href="${href}"><span class="ikon" data-lucide="${ikon}"></span><span>${label}</span></a>`).join("")}</div>` : ""}</nav>
${cariCepat}
${!db.akun
    /* profil belum termuat: kerangka netral, bukan inisial "M" dari "Memuat…" */
    ? `<div class="me kerangka" aria-busy="true"><span class="profil"><span class="avatar"></span><span class="siapa"><b></b><span></span></span></span><span class="sr-only">Memuat profil…</span></div>`
    : `<div class="me">${tautanProfil(`<div class="avatar">${avatarHTML(akun)}</div><div class="siapa"><b>${esc(akun.nama)}</b><span>${tamu ? "Belum masuk" : labelPeran(akun.role)}</span></div>`)}
${tamu
    ? `<a class="keluar" href="${keMasuk()}" title="Masuk"><span class="ikon" data-lucide="log-in"></span><span class="lengkap">Masuk</span></a>`
    : `<a class="keluar" href="../auth/login.html" title="Keluar"><span class="ikon" data-lucide="log-out"></span><span class="lengkap">Keluar</span></a>`}</div>`}`);
  pasangLainnya();
  /* badge pesanan aktif milik akun ini (menu pembeli) */
  const jmlPesan = el("jmlPesan");
  const jmlKeranjang = el("jmlKeranjang");
  if (jmlKeranjang) jmlKeranjang.textContent = (db.keranjang && nKeranjang()) || "";
  if (jmlPesan) jmlPesan.textContent = pesananku().filter(aktif).length || "";
  gambarBadgeAntrean();
  /* badge barang yang stoknya menipis (≤ 3) atau habis (menu staff/admin) */
  const jmlStok = el("jmlStok");
  if (jmlStok) jmlStok.textContent = (db.produk || []).filter((p) => p.stok <= 3).length || "";
}

function gambarBadgeAntrean() {
  const badge = el("jmlAntrean");
  if (badge) badge.textContent = (antreanPesanan?.size ?? nTunggu()) || "";
}

function pantauPesananMasuk() {
  antreanPesanan = new Set(db.pesanan.filter((o) => o.status === "Menunggu").map((o) => o.id));
  const belumDibuka = new Set();
  const wadah = document.createElement("div");
  wadah.className = "notifikasi-pesanan";
  wadah.innerHTML = `
    <div class="sr-only" role="status"></div>
    <aside class="bubble-pesanan" aria-label="Notifikasi pesanan masuk" hidden>
      <span class="ikon" data-lucide="bell-ring" aria-hidden="true"></span>
      <div><b></b><a href="../toko/pesanan.html?status=Menunggu">Lihat antrean pesanan</a></div>
      <button type="button" aria-label="Tutup notifikasi pesanan"><span class="ikon" data-lucide="x"></span></button>
    </aside>`;
  document.body.append(wadah);
  gambarIkon();

  const bubble = wadah.querySelector("aside");
  const judul = bubble.querySelector("b");
  const pengumuman = wadah.querySelector('[role="status"]');
  function gambarBubble() {
    const teks = belumDibuka.size ? `${belumDibuka.size} pesanan baru masuk` : "";
    if (judul.textContent !== teks) {
      judul.textContent = teks;
      pengumuman.textContent = teks;
    }
    bubble.hidden = !teks;
  }
  bubble.querySelector("button").onclick = () => {
    belumDibuka.clear();
    gambarBubble();
    el("jmlAntrean")?.closest("a").focus();
  };

  let memeriksa = false;
  async function periksaAntrean() {
    if (document.hidden || memeriksa) return;
    memeriksa = true;
    try {
      const { data, error } = await api.get("/pesanan/antrean");
      if (error) return;
      const terbaru = new Set(data);
      for (const id of terbaru) if (!antreanPesanan.has(id)) belumDibuka.add(id);
      for (const id of belumDibuka) if (!terbaru.has(id)) belumDibuka.delete(id);
      antreanPesanan = terbaru;
      gambarBadgeAntrean();
      gambarBubble();
    } finally {
      memeriksa = false;
    }
  }
  setInterval(periksaAntrean, 15_000);
  document.addEventListener("visibilitychange", periksaAntrean);
}

/* lembar "Lainnya" di bar bawah HP: buka/tutup, Esc & ketuk di luar menutup */
let tutupLainnya = null;
function pasangLainnya() {
  const tombol = el("tombolLainnya"), lembar = el("lembarLainnya");
  if (tutupLainnya) document.removeEventListener("click", tutupLainnya), document.removeEventListener("keydown", tutupLainnya);
  if (!tombol || !lembar) return;
  const atur = (buka) => { lembar.hidden = !buka; tombol.setAttribute("aria-expanded", String(buka)); };
  tombol.addEventListener("click", (e) => { e.stopPropagation(); atur(lembar.hidden); if (!lembar.hidden) lembar.querySelector("a")?.focus(); });
  tutupLainnya = (e) => {
    if (lembar.hidden) return;
    if (e.type === "keydown" ? e.key === "Escape" : !lembar.contains(e.target)) { atur(false); if (e.type === "keydown") tombol.focus(); }
  };
  document.addEventListener("click", tutupLainnya);
  document.addEventListener("keydown", tutupLainnya);
}

/* guest on a cart/orders/history page opened by direct URL: just a bottom toast with a login link */
function tampilAjakanMasuk(teks) {
  document.querySelector("main")?.querySelectorAll(":scope > :not(.head)").forEach((e) => e.remove());
  notif(teks, { href: keMasuk(), label: "Masuk", tetap: true });
}

/* guest taps Keranjang/Pesanan/Riwayat in the menu: stay on the page, show the toast instead */
document.addEventListener("click", (e) => {
  const a = e.target.closest("#side a[href]");
  const teks = a && db.akun && db.akun.id == null && AJAKAN_MASUK[a.getAttribute("href")];
  if (!teks) return;
  e.preventDefault();
  notif(teks, { href: keMasuk(), label: "Masuk" });
});

/* data gagal dimuat: jelaskan, beri jalan keluar (muat ulang / ke beranda) */
function tampilGalatMuat(error) {
  const main = document.querySelector("main");
  if (!main) return;
  const beranda = TUJUAN_PERAN[peran] || "index.html";
  const diBeranda = new URL(beranda, location.href).pathname === location.pathname;
  const kotak = document.createElement("div");
  kotak.className = "kosong galat-muat";
  kotak.setAttribute("role", "alert");
  kotak.innerHTML = `<span class="ikon" data-lucide="cloud-off"></span>
  <b>Data belum bisa dimuat</b>
  <span>${esc((error && error.message) || "Koneksi ke server terputus.")}</span>
  <div class="aksi"><button class="btn utama" type="button"><span class="ikon" data-lucide="rotate-cw"></span>Muat ulang</button>${diBeranda ? "" : `<a class="btn" href="${beranda}">Ke beranda</a>`}</div>`;
  kotak.querySelector("button").addEventListener("click", () => location.reload());
  main.replaceChildren(kotak);
  gambarIkon();
}

async function mulaiAplikasi(mulai) {
  gambarSidebar();
  muatLucide();
  try {
    await muatData();
    gambarSidebar();
    if (peran === "admin" || peran === "staff") pantauPesananMasuk();
    const ajakan = db.akun.id == null && AJAKAN_MASUK[halamanIni()];
    if (ajakan) return tampilAjakanMasuk(ajakan);
    mulai();
  } catch (error) {
    console.error("Gagal memuat data:", error);
    tampilGalatMuat(error);
  }
}
