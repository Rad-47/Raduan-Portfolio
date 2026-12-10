// Draws the story comic into public/story: four ink backgrounds, and eight
// transparent character layers that line up with them.
//   node scripts/story-art/render.mjs
// The character poses in ./poses were made by Raduan in ChatGPT.
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const OUT = fileURLToPath(new URL("../../public/story/", import.meta.url));
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SCENES = ["dhaka", "export", "toronto", "today"];
/** Where each pose stands in the 1200x675 scene: [left, top, scale, w, h]. */
const POSES = {
  "dhaka-a": [392, 107, 0.364, 1024, 1536],
  "dhaka-b": [285, 99, 0.452, 1248, 1248],
  "export-a": [374, 108, 0.364, 1024, 1536],
  "export-b": [374, 108, 0.364, 1024, 1536],
  "toronto-a": [372, 201, 0.325, 1024, 1536],
  "toronto-b": [354, 60, 0.385, 1024, 1536],
  "today-a": [400, 109, 0.364, 1024, 1536],
  "today-b": [454, 263, 0.27, 1024, 1536],
};

const tmp = mkdtempSync(join(tmpdir(), "story-art-"));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmp, "chrome")}`, "--allow-file-access-from-files", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 50 && !ws; i++) {
  await sleep(200);
  try {
    const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
    if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
  } catch {
    // Chrome is still starting; try again.
  }
}
await new Promise((r) => ws.addEventListener("open", r));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (m) => { const msg = JSON.parse(m.data); pending.get(msg.id)?.(msg); pending.delete(msg.id); });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

async function shoot(name, svg) {
  const file = join(tmp, `${name}.html`);
  writeFileSync(file, `<body style="margin:0">${svg}</body>`);
  await send("Page.navigate", { url: `file://${file}` });
  await sleep(2500);
  const shot = await send("Page.captureScreenshot", { format: "webp", quality: 88 });
  writeFileSync(join(OUT, `${name}.webp`), Buffer.from(shot.result.data, "base64"));
}

await send("Emulation.setDeviceMetricsOverride", { width: 2400, height: 1350, deviceScaleFactor: 1, mobile: false });
for (const scene of SCENES) {
  const svg = join(tmp, `${scene}.svg`);
  execFileSync("node", [join(HERE, `${scene}.mjs`), svg]);
  await shoot(scene, readFileSync(svg, "utf8"));
}
// Transparent layers. The white edge lifts his black hoodie off the night sky;
// the threshold keeps it off the soft green glows.
await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
for (const [name, [x, y, k, w, h]] of Object.entries(POSES)) {
  await shoot(name, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="2400" height="1350"><defs><filter id="edge" x="0" y="0" width="1200" height="675" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feComponentTransfer in="SourceAlpha" result="solid"><feFuncA type="linear" slope="20" intercept="-18.5"/></feComponentTransfer><feMorphology in="solid" operator="dilate" radius="2.6" result="fat"/><feFlood flood-color="#fdfbf7"/><feComposite in2="fat" operator="in" result="rim"/><feMerge><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#edge)"><image href="${new URL(`./poses/${name}.webp`, import.meta.url).href}" x="${x}" y="${y}" width="${w * k}" height="${h * k}"/></g></svg>`);
}
ws.close();
chrome.kill();
await sleep(800);
rmSync(tmp, { recursive: true, force: true });
