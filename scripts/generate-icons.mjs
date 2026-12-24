// Generates the «اتطمن» (Ittammen) app icon + splash screens.
// Logo: a blood-pressure monitor (cuff + gauge display) with a heart pulse line
// on a teal rounded background. Runs after `cap sync` via the
// "capacitor:sync:after" npm script, so CI regenerates icons on every build
// (the android/ folder itself is not committed to GitHub).
import sharp from "sharp";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const resDir = path.join(root, "android", "app", "src", "main", "res");

// BP monitor artwork on a 1024x1024 canvas. `pad` shrinks the artwork toward
// the centre (adaptive-icon safe zone / splash).
function logoSVG({ size = 1024, pad = 0, background = true } = {}) {
  const s = size / 1024;
  const inner = 1024 - pad * 2;
  const k = inner / 1024;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#14b8a6"/>
      <stop offset="1" stop-color="#0f766e"/>
    </linearGradient>
    <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ecfdf5"/>
      <stop offset="1" stop-color="#ccfbf1"/>
    </linearGradient>
  </defs>
  ${background ? `<rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#bg)"/>` : ""}
  <g transform="translate(${pad * s} ${pad * s}) scale(${k * s})">
    <!-- cuff (arm band) behind the monitor -->
    <path d="M640 300 q170 40 170 220 q0 180 -170 220 l-60 -70 q110 -35 110 -150 q0 -115 -110 -150 Z" fill="#0b4f4a" opacity="0.55"/>
    <path d="M655 345 q115 35 115 175 q0 140 -115 175 l-35 -45 q75 -30 75 -130 q0 -100 -75 -130 Z" fill="#134e4a" opacity="0.8"/>
    <!-- tube from cuff to monitor -->
    <path d="M600 640 q-40 90 -150 95" fill="none" stroke="#99f6e4" stroke-width="34" stroke-linecap="round"/>
    <!-- monitor body -->
    <rect x="215" y="235" width="400" height="520" rx="72" fill="#ffffff"/>
    <rect x="215" y="235" width="400" height="520" rx="72" fill="none" stroke="#0b4f4a" stroke-opacity="0.15" stroke-width="6"/>
    <!-- display -->
    <rect x="268" y="300" width="294" height="270" rx="36" fill="url(#screen)"/>
    <!-- readings on display -->
    <text x="415" y="405" font-family="Arial, sans-serif" font-size="104" font-weight="800" fill="#0f766e" text-anchor="middle">120</text>
    <text x="415" y="548" font-family="Arial, sans-serif" font-size="84" font-weight="700" fill="#115e59" text-anchor="middle">80</text>
    <!-- heart pulse line across the display -->
    <polyline points="282,462 350,462 375,428 402,496 428,462 548,462" fill="none" stroke="#e11d48" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- heart -->
    <path d="M415 648 c-11-20-45-23-57-5 c-11 16 2 37 57 65 c55-28 68-49 57-65 c-12-18-46-15-57 5Z" fill="#e11d48"/>
    <!-- button -->
    <circle cx="415" cy="660" r="0" fill="none"/>
  </g>
</svg>`;
}

function splashSVG(width, height) {
  const logoSize = Math.round(Math.min(width, height) * 0.52);
  const x = Math.round((width - logoSize) / 2);
  const y = Math.round((height - logoSize) / 2);
  const inner = logoSVG({ size: logoSize }).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#0f766e"/>
  <g transform="translate(${x} ${y})">${inner}</g>
</svg>`;
}

async function render(svg, outPath) {
  await mkdir(path.dirname(outPath), { recursive: true });
  await sharp(Buffer.from(svg)).png().toFile(outPath);
  console.log("wrote", path.relative(root, outPath));
}

const mipmaps = [
  ["mipmap-mdpi", 48], ["mipmap-hdpi", 72], ["mipmap-xhdpi", 96],
  ["mipmap-xxhdpi", 144], ["mipmap-xxxhdpi", 192],
];
for (const [dir, size] of mipmaps) {
  await render(logoSVG({ size }), path.join(resDir, dir, "ic_launcher.png"));
  await render(logoSVG({ size }), path.join(resDir, dir, "ic_launcher_round.png"));
  // Adaptive icon foreground: artwork inside the safe zone, transparent bg.
  const fg = Math.round(size * 2.25);
  await render(logoSVG({ size: fg, pad: fg * 0.19, background: false }),
    path.join(resDir, dir, "ic_launcher_foreground.png"));
}

// Adaptive icon background colour (matches the logo gradient base).
const valuesDir = path.join(resDir, "values");
await mkdir(valuesDir, { recursive: true });
await writeFile(path.join(valuesDir, "ic_launcher_background.xml"),
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0F766E</color>\n</resources>\n`);
console.log("wrote", path.relative(root, path.join(valuesDir, "ic_launcher_background.xml")));

const splashes = [
  ["drawable-port-mdpi", 320, 480], ["drawable-port-hdpi", 480, 800],
  ["drawable-port-xhdpi", 720, 1280], ["drawable-port-xxhdpi", 960, 1600],
  ["drawable-port-xxxhdpi", 1280, 1920],
  ["drawable-land-mdpi", 480, 320], ["drawable-land-hdpi", 800, 480],
  ["drawable-land-xhdpi", 1280, 720], ["drawable-land-xxhdpi", 1600, 960],
  ["drawable-land-xxxhdpi", 1920, 1280],
  ["drawable", 480, 320],
];
for (const [dir, w, h] of splashes) {
  await render(splashSVG(w, h), path.join(resDir, dir, "splash.png"));
}

// App display name + exact-alarm permission (medication reminders on time).
// The android/ folder is regenerated in CI, so patch it here after cap sync.
try {
  const stringsPath = path.join(resDir, "values", "strings.xml");
  let strings = await readFile(stringsPath, "utf8");
  strings = strings.replace(/<string name="app_name">[^<]*<\/string>/, '<string name="app_name">اتطمن</string>')
                   .replace(/<string name="title_activity_main">[^<]*<\/string>/, '<string name="title_activity_main">اتطمن</string>');
  await writeFile(stringsPath, strings);
  console.log("patched app name in strings.xml");
} catch (e) { console.warn("strings.xml patch skipped:", e.message); }
try {
  const manifestPath = path.join(root, "android", "app", "src", "main", "AndroidManifest.xml");
  let manifest = await readFile(manifestPath, "utf8");
  if (!manifest.includes("SCHEDULE_EXACT_ALARM")) {
    manifest = manifest.replace("</manifest>",
      '    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />\n</manifest>');
    await writeFile(manifestPath, manifest);
    console.log("added SCHEDULE_EXACT_ALARM permission");
  }
} catch (e) { console.warn("AndroidManifest patch skipped:", e.message); }
console.log("اتطمن icons + splash generated.");
