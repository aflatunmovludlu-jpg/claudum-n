// node preview.mjs out_dir t1 t2 ...  -> PNG frames at 540x960
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
const require = createRequire("/opt/node22/lib/node_modules/x.js");
let pw; try { pw = require("playwright"); } catch { pw = createRequire(import.meta.url)("playwright"); }
const root = process.cwd();
const MIME = { ".html": "text/html", ".css": "text/css", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
const server = createServer(async (q, r) => { try { const p = resolve(root, decodeURIComponent(new URL(q.url, "http://x").pathname).slice(1)); const b = await readFile(p); r.writeHead(200, { "Content-Type": MIME[extname(p)] || "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise(r => server.listen(0, "127.0.0.1", r));
const b = await pw.chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; pg.on("pageerror", e => errs.push(String(e))); pg.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
await pg.goto(`http://127.0.0.1:${server.address().port}/canavar.html?render=1`); await pg.waitForFunction("window.ready===true");
const [out, ...ts] = process.argv.slice(2);
for (const t of ts) { await pg.evaluate(t => window.renderAt(+t), t); await pg.screenshot({ path: `${out}/f_${(+t).toFixed(2).padStart(6, "0")}.png`, clip: { x: 0, y: 0, width: 1080, height: 1920 }, scale: "css" }); }
if (errs.length) console.log("ERRORS:", errs.slice(0, 5).join("\n"));
await b.close(); server.close();
