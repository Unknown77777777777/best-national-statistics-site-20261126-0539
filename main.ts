// NusaData — program penyerah make.fun (best-national-statistics-site-20261126-0539).
// Menyalin app/ + screenshots/ ke direktori output lalu membangun dossier.json
// memakai buildDossier dari vendor/makefun-frontend.ts (salinan byte-identik kit).
// Deterministik dan idempotent: dua kali jalan menghasilkan byte yang sama persis.
import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cp, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

async function countFiles(dir) {
  let n = 0;
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) n += await countFiles(p);
    else if (e.isFile()) n += 1;
  }
  return n;
}

const appDir = join(repoDir, "app");
try {
  const st = await stat(appDir);
  if (!st.isDirectory()) throw new Error("bukan direktori");
} catch {
  console.error(
    "ERROR: direktori app/ tidak ditemukan di " + appDir +
    " — jalankan main.ts dari root repo NusaData yang berisi folder app/ dan screenshots/."
  );
  process.exit(1);
}
const shotsDir = join(repoDir, "screenshots");
try {
  const st = await stat(shotsDir);
  if (!st.isDirectory()) throw new Error("bukan direktori");
} catch {
  console.error(
    "ERROR: direktori screenshots/ tidak ditemukan di " + shotsDir +
    " — repo harus berisi 4 screenshot (1-beranda.jpg, 2-ekonomi.jpg, 3-populasi.jpg, 4-ponsel.jpg)."
  );
  process.exit(1);
}

await mkdir(outDir, { recursive: true });
await cp(appDir, join(outDir, "app"), { recursive: true });
await cp(shotsDir, join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outDir, CAPS);
await writeFile(join(outDir, "dossier.json"), dossier);

const appFiles = await countFiles(join(outDir, "app"));
const shotFiles = await countFiles(join(outDir, "screenshots"));
console.log(
  "NusaData: " + appFiles + " file app, " + shotFiles + " screenshot, dossier " +
  dossier.length + " byte -> " + join(outDir, "dossier.json")
);
