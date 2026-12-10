// Captures high-DPI screenshots of SORTIK from the local dev stack for the poster.
// Usage: node shots.mjs [baseUrl]   (default http://localhost:8081, dev seed data)
// Writes cropped PNGs to ./img. Set ONLY='["cari"]' to re-shoot a subset.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const BASE = process.argv[2] || "http://localhost:8081";
const OUT = "img";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SANDI = "Sortik#2026"; // dev seed password (backend/db/seed.sql)
mkdirSync(OUT, { recursive: true });

const DESKTOP = { viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2 };
const MOBILE = { viewport: { width: 430, height: 932 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const only = JSON.parse(process.env.ONLY || "null");
const want = (n) => !only || only.includes(n);

const browser = await chromium.launch({ executablePath: CHROME });

async function session(email, opts) {
  const ctx = await browser.newContext({ ...opts, locale: "id-ID", reducedMotion: "reduce" });
  if (email) {
    const r = await ctx.request.post(BASE + "/api/masuk", { data: { email, sandi: SANDI }, headers: { Origin: BASE } });
    if (!r.ok()) throw new Error(`login ${email}: ${r.status()}`);
  }
  return ctx;
}

// Screenshot the union box of the given selectors (plus padding), or the viewport when none given.
async function shot(ctx, path, name, { sel, pad = 0, prepare, wait = 900, maxH = Infinity } = {}) {
  if (!want(name)) return;
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  if (prepare) await prepare(page);
  await page.waitForTimeout(wait);
  if (!sel) {
    await page.screenshot({ path: `${OUT}/${name}.png` });
  } else {
    const boxes = [];
    for (const s of [].concat(sel)) {
      const b = await page.locator(s).first().boundingBox();
      if (!b) throw new Error(`${name}: ${s} not visible`);
      boxes.push(b);
    }
    const x0 = Math.min(...boxes.map((b) => b.x)) - pad, y0 = Math.min(...boxes.map((b) => b.y)) - pad;
    const x1 = Math.max(...boxes.map((b) => b.x + b.width)) + pad, y1 = Math.max(...boxes.map((b) => b.y + b.height)) + pad;
    await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true, clip: { x: x0, y: y0, width: x1 - x0, height: Math.min(y1 - y0, maxH) } });
  }
  await page.close();
  console.log("saved", name);
}

// Buyer (budi): two TWS earbuds in the cart so checkout has content.
const buyer = await session("budi@sortik.id", DESKTOP);
await buyer.request.put(BASE + "/api/keranjang/6", { data: { jumlah: 2 }, headers: { Origin: BASE } });
await shot(buyer, "/user/cari.html?q=TWS&rak=A2", "cari", { sel: "main", pad: 0 });
await shot(buyer, "/user/checkout.html", "checkout", { sel: ["main .checkout-atas", "#bayarCard", "main .samping"] });
await shot(buyer, "/user/pesan.html", "status", { sel: "#detail" });
await buyer.close();

const phone = await session("budi@sortik.id", MOBILE);
await shot(phone, "/user/produk.html?id=6", "produk-hp");
await phone.close();

const staff = await session("staff@sortik.id", DESKTOP);
await shot(staff, "/toko/pesanan.html", "antrean", { sel: "section.card.pesanan" });
await shot(staff, "/toko/rak.html", "tata-rak", { sel: "main > section.card" });
await staff.close();

const admin = await session("admin@sortik.id", DESKTOP);
await shot(admin, "/toko/produk.html", "barang", { sel: "main > section.card", maxH: 470 });
await shot(admin, "/toko/keuangan.html", "keuangan", { sel: ["main > section.card:nth-of-type(1)", "main > section.card:nth-of-type(2)"] });
await admin.close();

await browser.close();
