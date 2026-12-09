/* Kelola transaksi bersama untuk staff dan admin.
   Daftar ini antrean kerja: yang perlu ditindak paling atas, satu tombol
   "langkah berikutnya" per pesanan. */
const q = new URLSearchParams(location.search);
const param = q.get("status") || "";
/* ?id= (dari beranda) membuka satu pesanan: cari kodenya di semua status */
const pesananTuju = db.pesanan.find((o) => o.id === +q.get("id"));
/* ?status=belum (tautan lama) = chip "Perlu bayar" */
let status = pesananTuju ? "" : param === "belum" ? "bayar" : param || "aktif";
let cari = pesananTuju ? kodePesanan(pesananTuju).toLowerCase() : "";

const semua = () => db.pesanan;
const cocokStatus = (o, s) => !s || (s === "aktif" ? aktif(o) : s === "bayar" ? !o.lunas && !batal(o) : o.status === s);
const cocokCari = (o) => {
  if (!cari) return true;
  const teks = [kodePesanan(o), o.pembeli, ...o.items.map((x) => produkById(x.produk).nama)].join(" ").toLowerCase();
  return teks.includes(cari);
};
/* perubahan status ditahan sebentar agar bisa diurungkan (server hanya mengizinkan maju);
   id pesanan → { tujuan, waktu } */
const JEDA_URUNG = 5000;
const tertunda = new Map();
/* empat chip yang paling sering dipakai; status lain lewat menu pilihan */
const CHIP_UTAMA = [["aktif", "Aktif"], ["bayar", "Perlu bayar"], ["Siap", "Siap diambil"], ["", "Semua"]];
const STATUS_LAIN = ["Menunggu", "Diproses", "Selesai", "Dibatalkan"];

/* urutan kerja: bukti transfer masuk → diproses → siap → menunggu bayar → selesai → batal */
const prioritas = (o) => {
  if (batal(o)) return 5;
  if (o.status === "Selesai") return 4;
  if (!o.lunas) return o.bukti ? 0 : 3;
  return o.status === "Siap" ? 2 : 1;
};
const urut = (a, b) => prioritas(a) - prioritas(b)
  /* yang aktif: terlama dulu (antre); yang selesai/batal: terbaru dulu */
  || (prioritas(a) >= 4 ? b.dibuat.localeCompare(a.dibuat) : a.dibuat.localeCompare(b.dibuat))
  || a.id - b.id;

/* status berikutnya yang boleh dipilih staff, atau null */
const lanjutan = (o) => {
  const tahap = ALUR.indexOf(o.status);
  return o.lunas && tahap >= 0 && tahap < ALUR.length - 1 ? ALUR[tahap + 1] : null;
};

const baris = (o) => {
  /* stok sudah dicadangkan saat checkout, jadi konfirmasi bayar tidak lagi bergantung pada stok */
  const kurang = false;
  const barisBarang = o.items.map((x) => {
    const p = produkById(x.produk);
    return `<span>${esc(p.nama || "Produk tidak tersedia")} · ${x.jumlah} unit · ${rp(x.harga * x.jumlah)}${p.rak ? " " + tagRak(p.rak) : ""}</span>`;
  });
  /* lebih dari satu barang: ringkas jadi "3 barang · Rak A2 · Rak B1", rinciannya dibuka bila perlu */
  const rakUnik = [...new Set(o.items.map((x) => produkById(x.produk).rak).filter(Boolean))];
  const rincian = o.items.length < 2 ? barisBarang.join("")
    : `<details class="rincian"><summary>${jumlahItem(o)} barang${rakUnik.length ? " · " + rakUnik.map(tagRak).join(" ") : ""}</summary>${barisBarang.join("")}</details>`;
  const tujuan = lanjutan(o);
  const tunda = tertunda.get(o.id);
  const aksi = tunda ? `<button class="btn" type="button" data-urung="${o.id}"><span class="ikon" data-lucide="undo-2"></span>Urungkan</button>`
    : batal(o) ? ""
    : !o.lunas ? `<button class="btn utama" type="button" data-lunas="${o.id}"${kurang ? ' disabled title="Stok tidak cukup"' : ""}><span class="ikon" data-lucide="credit-card"></span>${o.bayar === "Bayar di kasir" ? "Tandai Dibayar" : "Konfirmasi Transfer"}</button>`
    : tujuan ? `<button class="btn utama" type="button" data-lanjut="${o.id}" data-tujuan="${tujuan}"><span class="ikon" data-lucide="arrow-right"></span>Tandai ${tujuan}</button>`
    : "";
  return `<div class="row">
    <button class="thumb" type="button" data-foto="${o.id}" title="Perbesar foto barang">${fotoHTML(produkById(o.items[0].produk))}</button>
    <div><b>${kodePesanan(o)} · ${esc(o.pembeli || "-")}</b><span>${tglID(o.tanggal)} · ${rp(o.total)} · ${o.cara === "antar" ? "Antar ke " + esc(o.alamat || "-") : "Ambil di tempat"}</span>
      ${rincian}<div class="rowinfo">${tagStatus(tunda ? tunda.tujuan : o.status)}${tagBayar(o)}
      ${kurang ? '<span class="tag habis">Stok tidak cukup</span>' : ""}
      ${o.bukti ? `<button class="btn bukti" type="button" data-bukti="${o.id}">Lihat bukti transfer</button>` : !o.lunas && !batal(o) && o.bayar === "Transfer ke admin" ? '<span class="tag belum">Belum ada bukti</span>' : ""}</div></div>
    <div class="btns">${aksi}</div></div>`;
};

function daftar() {
  const hasil = semua().filter((o) => cocokStatus(o, status) && cocokCari(o)).sort(urut);
  const belum = hasil.filter((o) => !o.lunas && !batal(o)).length;
  isi("hasil", `${hasil.length} pesanan${belum ? ` · ${belum} belum dibayar` : ""}`);
  isi("list", hasil.length ? hasil.map(baris).join("")
    : pesanKosong("receipt", cari ? "Tidak ada pesanan yang cocok dengan pencarian." : status === "aktif" ? "Semua pesanan sudah ditangani." : "Belum ada pesanan dengan status ini."));
  segarChip();
}
const jml = (nilai) => semua().filter((o) => cocokStatus(o, nilai)).length;
function segarChip() {
  el("chips").querySelectorAll("button").forEach((b) => {
    const nilai = b.dataset.nilai;
    b.classList.toggle("on", nilai === status);
    b.setAttribute("aria-pressed", nilai === status);
    b.innerHTML = `${CHIP_UTAMA.find(([v]) => v === nilai)[1]} <span class="jml">${jml(nilai)}</span>`;
  });
  const lain = el("statusLain");
  lain.value = STATUS_LAIN.includes(status) ? status : "";
  lain.classList.toggle("on", STATUS_LAIN.includes(status));
  [...lain.options].slice(1).forEach((opsi) => { opsi.textContent = `${opsi.value} (${jml(opsi.value)})`; });
}
isi("chips", CHIP_UTAMA.map(([nilai]) => `<button type="button" data-nilai="${nilai}"></button>`).join("")
  + `<select id="statusLain" aria-label="Status lain"><option value="">Status lain…</option>${STATUS_LAIN.map((s) => `<option value="${s}">${s}</option>`).join("")}</select>`);
el("chips").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  status = b.dataset.nilai;
  daftar();
});
el("statusLain").addEventListener("change", (e) => { status = e.target.value || "aktif"; daftar(); });
el("cari").value = cari;
el("cari").addEventListener("input", () => { cari = el("cari").value.trim().toLowerCase(); daftar(); });

el("list").addEventListener("click", async (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const o = db.pesanan.find((x) => x.id === +(b.dataset.foto || b.dataset.bukti || b.dataset.lunas || b.dataset.lanjut || b.dataset.urung));
  if (!o) return;
  if (b.dataset.foto) { const p = produkById(o.items[0].produk), sumber = galeriProduk(p)[0]; if (sumber) lihatGambar(sumber, p.nama); else notif("Barang ini belum punya foto."); return; }
  if (b.dataset.bukti) { if (o.bukti) lihatGambar(o.bukti, `Bukti transfer ${kodePesanan(o)}`); return; }
  if (b.dataset.lanjut) return lanjutkan(o, b.dataset.tujuan);
  if (b.dataset.urung) return urungkan(o);
  if (!b.dataset.lunas) return;
  const tunai = o.bayar === "Bayar di kasir";
  const yakin = await konfirmasi(
    tunai ? `Tandai ${kodePesanan(o)} dibayar?` : `Konfirmasi transfer ${kodePesanan(o)}?`,
    `${tunai ? "Pastikan uang" : "Pastikan transfer"} ${rp(o.total)} dari ${o.pembeli || "pembeli"} sudah diterima. Pesanan akan langsung diproses dan tidak bisa dibatalkan dari sini.`,
    tunai ? "Ya, sudah dibayar" : "Ya, transfer masuk",
    false
  );
  if (!yakin) return;
  b.disabled = true;
  const r = await api.post(`/pesanan/${o.id}/bayar`, {});
  if (r.error) { notif(r.error); b.disabled = false; return; }
  perbarui(r.data);
  notif("Pembayaran dikonfirmasi.");
  daftar();
});

/* ganti pesanan di cache db dengan versi terbaru dari server */
function perbarui(baru) {
  const i = db.pesanan.findIndex((x) => x.id === baru.id);
  if (i >= 0) db.pesanan[i] = baru;
  if (baru.status !== "Menunggu") antreanPesanan?.delete(baru.id);
  gambarSidebar();
}

/* majukan status satu langkah (Diproses → Siap → Selesai); urutan dijaga server.
   Dikirim setelah JEDA_URUNG agar salah klik masih bisa diurungkan. */
function lanjutkan(o, tujuan) {
  tertunda.set(o.id, { tujuan, waktu: setTimeout(() => kirimStatus(o.id), JEDA_URUNG) });
  notif(`${kodePesanan(o)} → ${tujuan}`, { label: "Urungkan", klik: () => urungkan(o) });
  daftar();
}
function urungkan(o) {
  const t = tertunda.get(o.id);
  if (!t) return;
  clearTimeout(t.waktu);
  tertunda.delete(o.id);
  notif(`${kodePesanan(o)} tetap ${o.status}.`);
  daftar();
}
async function kirimStatus(id) {
  const t = tertunda.get(id);
  if (!t) return;
  tertunda.delete(id);
  const r = await api.post(`/pesanan/${id}/status`, { status: t.tujuan });
  if (r.error) notif(r.error);
  else perbarui(r.data);
  daftar();
}
/* halaman ditinggal sebelum jeda habis: kirim sekarang (keepalive agar tidak terputus) */
addEventListener("pagehide", () => {
  tertunda.forEach((t, id) => {
    clearTimeout(t.waktu);
    fetch(`/api/pesanan/${id}/status`, {
      method: "POST", credentials: "same-origin", keepalive: true,
      headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: t.tujuan }),
    });
  });
  tertunda.clear();
});
daftar();
