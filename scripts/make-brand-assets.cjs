// One-off: renders the share image (public/og.png) and icons
// (public/icon.png, public/apple-touch-icon.png) from the logo and design tokens.
// Needs Playwright with Chromium: `node scripts/make-brand-assets.cjs`.
// Re-run only when the logo, the headline or the colours change.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const logo = fs.readFileSync(path.join(root, "public/logo.svg"), "utf8");
const font = (w) =>
  fs.readFileSync(path.join(root, `src/fonts/inter-latin-${w}-normal.woff2`)).toString("base64");
const logoUrl = "data:image/svg+xml;base64," + Buffer.from(logo).toString("base64");

const css = `
@font-face{font-family:Inter;font-weight:300;src:url(data:font/woff2;base64,${font(300)}) format("woff2")}
@font-face{font-family:Inter;font-weight:400;src:url(data:font/woff2;base64,${font(400)}) format("woff2")}
*{margin:0;box-sizing:border-box}
body{background:#0d0d0e;color:#eeeee8;font-family:Inter}
.logo{background:#eeeee8;-webkit-mask:url(${logoUrl}) center/contain no-repeat;mask:url(${logoUrl}) center/contain no-repeat}
`;

const og = `<style>${css}
.wrap{width:1200px;height:630px;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.wrap .logo{width:150px;aspect-ratio:987/568;-webkit-mask-position:left center;mask-position:left center}
h1{font-weight:300;font-size:96px;line-height:.98;letter-spacing:-.04em}
p{margin-top:24px;font-size:26px;color:#a3a39c}
</style><div class="wrap"><div class="logo"></div><div><h1>Design generalist.</h1><p>Max Nkosi</p></div></div>`;

const icon = (size) => `<style>${css}
.i{width:${size}px;height:${size}px;display:grid;place-items:center}
.i .logo{width:${Math.round(size * 0.78)}px;aspect-ratio:987/568}
</style><div class="i"><div class="logo"></div></div>`;

(async () => {
  const browser = await chromium.launch();
  const shot = async (html, w, h, out) => {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(root, "public", out) });
    await page.close();
    console.log("wrote public/" + out);
  };
  await shot(og, 1200, 630, "og.png");
  await shot(icon(64), 64, 64, "icon.png");
  await shot(icon(180), 180, 180, "apple-touch-icon.png");
  await browser.close();
})();
