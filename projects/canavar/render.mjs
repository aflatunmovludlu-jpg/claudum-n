// node render.mjs out.mp4  -> silent frame-exact video
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { spawn } from "node:child_process";
const pw = createRequire("/opt/node22/lib/node_modules/x.js")("playwright");
const root = process.cwd(), out = process.argv[2];
const MIME = { ".html": "text/html", ".css": "text/css", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
const server = createServer(async (q, r) => { try { const p = resolve(root, decodeURIComponent(new URL(q.url, "http://x").pathname).slice(1)); const b = await readFile(p); r.writeHead(200, { "Content-Type": MIME[extname(p)] || "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise(r => server.listen(0, "127.0.0.1", r));
const b = await pw.chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; pg.on("pageerror", e => errs.push(String(e)));
await pg.goto(`http://127.0.0.1:${server.address().port}/canavar.html?render=1`); await pg.waitForFunction("window.ready===true");
const C = await pg.evaluate("window.CONFIG"); const NF = Math.round(C.duration * C.fps);
const enc = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", "30", out], { stdio: ["pipe", "inherit", "inherit"] });
const done = new Promise((ok, no) => enc.on("close", c => c ? no(c) : ok()));
for (let f = 0; f < NF; f++) {
  await pg.evaluate(n => window.renderFrame(n), f);
  const img = await pg.screenshot({ type: "jpeg", quality: 95, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  if (!enc.stdin.write(img)) await new Promise(r => enc.stdin.once("drain", r));
  if (f % 150 === 0) console.log(`frame ${f}/${NF}`, errs.length ? errs[0] : "");
}
enc.stdin.end(); await done; await b.close(); server.close(); console.log("done", errs.length, "errors");
