// Renders poster.html to a print-ready A2 PDF and a 150 dpi PNG copy.
// Usage: node build.mjs   ->  sortik-poster-A2.pdf, sortik-poster-A2.png
// Before rendering it checks the display font, layout overflow, and lists unfilled data markers (.isi).
import { chromium } from "playwright-core";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = pathToFileURL(resolve("poster.html")).href;
const MM = 96 / 25.4; // CSS px per mm
const W = 420 * MM, H = 594 * MM;
const DPI = 150;
const scale = DPI / 96;

const browser = await chromium.launch({ executablePath: CHROME });

async function open(deviceScaleFactor) {
  const ctx = await browser.newContext({ viewport: { width: Math.ceil(W), height: Math.ceil(H) }, deviceScaleFactor });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.error("page error:", e.message));
  page.on("requestfailed", (r) => { if (!r.url().endsWith("logo-polinema.png")) console.error("missing:", r.url()); });
  await page.goto(URL);
  await page.waitForSelector("body[data-siap]");
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
  return { ctx, page };
}

const { ctx, page } = await open(1);

const report = await page.evaluate(() => {
  // Display font: Bahnschrift must load, and its width axis must respond to font-stretch.
  const probe = (family, stretch) => {
    const s = document.createElement("span");
    s.textContent = "Katalog toko elektronik SORTIK";
    s.style.cssText = `position:absolute;visibility:hidden;font:600 40px ${family};font-stretch:${stretch}`;
    document.body.append(s);
    const w = s.getBoundingClientRect().width;
    s.remove();
    return w;
  };
  const fallback = probe("serif", "100%");
  const rambu = probe("Rambu", "100%");
  const rambuSempit = probe("Rambu", "87.5%");

  // Anything spilling past the page edge.
  const poster = document.querySelector(".poster").getBoundingClientRect();
  const spill = [];
  for (const el of document.querySelectorAll(".poster *")) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.right > poster.right + 1 || r.bottom > poster.bottom + 1 || r.left < poster.left - 1) {
      spill.push(`${el.tagName.toLowerCase()}.${el.className?.baseVal ?? el.className} (${Math.round(r.right)}x${Math.round(r.bottom)})`);
    }
  }
  // Content squeezed out of its box (text taller than its container).
  const clipped = [...document.querySelectorAll(".poster p, .poster h1, .poster h2, .poster h3, figcaption")]
    .filter((el) => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)
    .map((el) => el.textContent.trim().slice(0, 40));

  const mm = (px) => Math.round((px * 25.4) / 96);
  const frames = [...document.querySelectorAll(".bingkai")].map((b) => {
    const r = b.getBoundingClientRect();
    return `${b.querySelector("img").getAttribute("src").replace("img/", "")} ${mm(r.width)}x${mm(r.height)}mm`;
  });
  const todo = [...document.querySelectorAll(".isi")].map((el) => el.dataset.isi || el.textContent.trim());
  return { fonts: { fallback, rambu, rambuSempit }, spill: spill.slice(0, 12), clipped, frames, todo };
});

const { fonts } = report;
if (Math.abs(fonts.rambu - fonts.fallback) < 1) console.warn("! Bahnschrift did not load; the display face fell back.");
else if (Math.abs(fonts.rambu - fonts.rambuSempit) < 1) console.warn("! Bahnschrift loaded, but its width axis is ignored (condensed text renders normal width).");
else console.log("ok  Bahnschrift loaded with variable width");
if (report.spill.length) console.warn("! Elements past the page edge:\n   " + report.spill.join("\n   "));
if (report.clipped.length) console.warn("! Clipped text:\n   " + report.clipped.join("\n   "));
console.log("    Screenshot frames: " + report.frames.join(", "));
if (report.todo.length) console.warn(`! ${report.todo.length} data marker(s) still to fill in:\n   - ` + report.todo.join("\n   - "));

await page.pdf({ path: "sortik-poster-A2.pdf", width: "420mm", height: "594mm", printBackground: true, preferCSSPageSize: true });
console.log("ok  sortik-poster-A2.pdf (420 x 594 mm)");
await ctx.close();

const png = await open(scale);
await png.page.screenshot({ path: "sortik-poster-A2.png", clip: { x: 0, y: 0, width: W, height: H } });
console.log(`ok  sortik-poster-A2.png (${Math.round(W * scale)} x ${Math.round(H * scale)} px, ${DPI} dpi)`);
await png.ctx.close();

await browser.close();
