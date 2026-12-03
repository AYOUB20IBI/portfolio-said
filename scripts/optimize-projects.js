/**
 * Optimise les images de « les projets/ » vers public/images/projets/<slug>/
 * et génère src/content/project-media.json (dimensions + palette extraite).
 *
 * Usage : node scripts/optimize-projects.js
 * Pour ajouter un projet : ajoutez une entrée dans `manifest` (la 1re image = couverture).
 */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "les projets");
const OUT = path.join(ROOT, "public", "images", "projets");
const MAX = 1800; // plus grand côté, assez pour lire le texte des menus
const QUALITY = 82;

const manifest = {
  "match-day": [
    "poste social media/neymar.jpg",
    "poste social media/réal.jpg",
    "poste social media/MATCH-DAY-MAROC.jpg",
    "poste social media/arsenal-vs-.jpg",
    "poste social media/manchiecter-city1111.jpg",
    "poste social media/raja day.jpg",
    "poste social media/Kvaratskhelia.jpg",
    "poste social media/UFC.jpg",
    "poste social media/khamazt.jpg",
    "post/NEXT MATCH.png",
  ],
  "easy-deutsch-academy": [
    "Habillage/Easy_Deutsch_Academy_200x69cm_print.jpg",
    "Habillage/affiche-70x45.jpg",
  ],
  "copy-home-habillage": ["Habillage/face-imprimée.jpg", "Habillage/bibliothèque.jpg"],
  "marketing-digital": [
    "post/CREATIVE.png",
    "post/DIGITAL MARKETING.png",
    "post/E-COMMERCE STRATEGIES .png",
    "post/Marketing 2025.png",
  ],
  "sante-medical": ["post/post A1.jpg", "post/POST TABIB 3.jpg"],
  "voyage-distribution": ["post/ATLAS AIRWAYS.png", "post/roxadistribution.png"],
  "ain-saiss": [
    "poste social media/Plan de travail 2.png",
    "poste social media/Plan de travail 1.jpg",
    "poste social media/Plan de travail 3.png",
    "poste social media/Plan de travail 4.png",
  ],
  "food-boissons": [
    "poste social media/BUrgar.jpg",
    "poste social media/PIZZA 12 copie.jpg",
    "poste social media/Chikeng.jpg",
    "poste social media/CAFE2.jpg",
    "poste social media/WhatsApp Image 2026-03-03 at 10.11.55 (1).jpeg",
    "poste social media/WhatsApp Image 2026-03-03 at 10.11.55.jpeg",
    "poste social media/WhatsApp Image 2026-03-03 at 10.11.56 (1).jpeg",
    "poste social media/WhatsApp Image 2026-03-03 at 10.11.56.jpeg",
    "poste social media/WhatsApp Image 2026-03-03 at 10.11.57 (1).jpeg",
    "poste social media/WhatsApp Image 2026-03-03 at 10.11.57.jpeg",
    "poste social media/cafeee.jpg",
    "poste social media/frech.png",
    "poste social media/pizza2028.avif",
  ],
  "cafe-ourika": [
    "MENU/ourika.png",
    "MENU/IMG-20260310-WA0015.jpg.jpeg",
    "MENU/IMG-20260310-WA0016.jpg.jpeg",
  ],
  "copy-home": [
    "Flayer/copy home flyer_Plan de travail 1.jpg",
    "Flayer/copy home flyer_Plan de travail 1 copy.jpg",
  ],
  "campagnes-services": [
    "poste social media/Plan de travail 1@4x.png",
    "poste social media/habillage pro vikolab.jpg",
    "poste social media/awani.jpg",
    "poste social media/l'Angliche.png",
  ],
  "sports-man": ["MENU/Sans titre - 1-01.jpg", "MENU/Sans titre - 1-02.jpg"],
  "bm2g-trading": [
    "Flayer/WhatsApp Image 2026-04-20 at 18.58.44.jpeg",
    "Flayer/WhatsApp Image 2026-04-20 at 18.58.48.jpeg",
  ],
  "menu-cafe-jus": ["MENU/cafe new-01.jpg", "MENU/cafe new-02.jpg", "MENU/cafeeee.jpg"],
  "flyers-publicitaires": ["Flayer/1.jpg", "Flayer/Flayer.jpg"],
};

/* ── Palette ─────────────────────────────────────────── */
const hex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
function hsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function colorName(r, g, b) {
  const [h, s, l] = hsl(r, g, b);
  if (l < 0.1) return "Noir";
  if (l > 0.92) return "Blanc";
  if (s < 0.14) return l < 0.35 ? "Anthracite" : l > 0.75 ? "Gris clair" : "Gris";
  const base =
    h < 12 || h >= 345 ? "Rouge" : h < 40 ? (l < 0.4 ? "Brun" : "Orange") : h < 65 ? "Jaune" : h < 160 ? "Vert" :
    h < 195 ? "Turquoise" : h < 250 ? "Bleu" : h < 290 ? "Violet" : "Rose";
  if (base === "Jaune" && l < 0.4) return "Olive";
  if (l < 0.28) return `${base} profond`;
  if (l > 0.78) return `${base} pâle`;
  return base;
}
async function palette(buffers) {
  const bins = new Map();
  for (const buf of buffers) {
    const { data } = await sharp(buf).resize(64, 64, { fit: "cover" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 3) {
      const k = (data[i] >> 4) << 8 | (data[i + 1] >> 4) << 4 | (data[i + 2] >> 4);
      const b = bins.get(k) || { n: 0, r: 0, g: 0, b: 0 };
      b.n++; b.r += data[i]; b.g += data[i + 1]; b.b += data[i + 2];
      bins.set(k, b);
    }
  }
  const sorted = [...bins.values()].map((b) => ({ n: b.n, r: b.r / b.n, g: b.g / b.n, b: b.b / b.n }))
    .map((c) => ({ ...c, score: c.n * (0.6 + hsl(c.r, c.g, c.b)[1]) })).sort((a, b) => b.score - a.score);
  const picked = [];
  for (const c of sorted) {
    if (picked.every((p) => Math.hypot(p.r - c.r, p.g - c.g, p.b - c.b) > 70)) picked.push(c);
    if (picked.length === 4) break;
  }
  const used = new Map();
  return picked.map((c) => {
    let name = colorName(c.r, c.g, c.b);
    const n = (used.get(name) || 0) + 1;
    used.set(name, n);
    if (n > 1) name += ` ${n}`;
    return { name, hex: hex(c.r, c.g, c.b) };
  });
}

(async () => {
  const media = {};
  let before = 0, after = 0;
  for (const [slug, files] of Object.entries(manifest)) {
    const dir = path.join(OUT, slug);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const images = [];
    const small = [];
    for (let i = 0; i < files.length; i++) {
      const input = path.join(SRC, files[i]);
      before += fs.statSync(input).size;
      const name = `${String(i + 1).padStart(2, "0")}.webp`;
      // Wide banners (e.g. 200x69 cm) get more pixels so their text stays readable
      const meta = await sharp(input).metadata();
      const max = meta.width / meta.height > 2 ? 2600 : MAX;
      const info = await sharp(input).rotate().resize(max, max, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: QUALITY, effort: 5 }).toFile(path.join(dir, name));
      after += info.size;
      images.push({ src: `/images/projets/${slug}/${name}`, w: info.width, h: info.height });
      small.push(await sharp(input).resize(200, 200, { fit: "inside" }).png().toBuffer());
    }
    media[slug] = { images, palette: await palette(small) };
    console.log(slug, images.length, "images", media[slug].palette.map((p) => `${p.name} ${p.hex}`).join(", "));
  }
  fs.writeFileSync(path.join(ROOT, "src", "content", "project-media.json"), JSON.stringify(media, null, 2) + "\n");
  console.log(`Total : ${(before / 1048576).toFixed(1)} Mo → ${(after / 1048576).toFixed(1)} Mo`);
})();
