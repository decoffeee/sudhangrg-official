// Bakes the section backdrops (the martyrs montage and the Himalaya behind
// "About") into light, desaturated WebPs, and converts the vision cut-out, so
// no parallax layer needs a CSS filter (a filter on a layer that moves every
// frame is re-rendered every frame). Uses the sharp that ships with Next.
//
//   node scripts/bake-backdrops.js
const path = require("path");
const sharp = require(path.join(require.resolve("next/package.json"), "../../sharp"));

const IMG = path.resolve(__dirname, "../public/images");
const at = (f) => path.join(IMG, f);

async function main() {
  // Faces: greyscale, lifted blacks, shown at ~620 design units (×2 for DPR).
  await sharp(at("genz.png"))
    .resize({ width: 1240, withoutEnlargement: true })
    .grayscale()
    .linear(0.85, 255 * 0.15) // contrast 0.85 about mid-grey
    .webp({ quality: 80 })
    .toFile(at("genz.webp"));

  // Range: 70% desaturated, softened. A 10%-opacity texture 1.5× the page
  // wide; 2000px is more than it can show.
  const h = sharp(at("himalaya.png")).resize({ width: 2000, withoutEnlargement: true });
  const grey = await h.clone().grayscale().raw().toBuffer({ resolveWithObject: true });
  const col = await h.clone().removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const alpha = await h.clone().ensureAlpha().extractChannel("alpha").raw().toBuffer();
  const { width, height } = col.info;
  const out = Buffer.alloc(width * height * 4);
  for (let i = 0, j = 0; i < width * height; i++, j += 4) {
    const g = grey.data[i];
    for (let c = 0; c < 3; c++) {
      const v = col.data[i * 3 + c] * 0.3 + g * 0.7; // grayscale(0.7)
      out[j + c] = Math.round(128 + (v - 128) * 0.9); // contrast(0.9)
    }
    out[j + 3] = alpha[i];
  }
  await sharp(out, { raw: { width, height, channels: 4 } }).webp({ quality: 78 }).toFile(at("himalaya.webp"));

  // Vision pair: the new front cut-out as WebP, the back downsized to what
  // the frame can show (it arrived at 4096px and 3.4 MB).
  await sharp(at("vision-front.png")).webp({ quality: 84 }).toFile(at("vision-front.webp"));
  const back = await sharp(at("vision-back.webp")).resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  require("fs").writeFileSync(at("vision-back.webp"), back);
}

main().then(() => console.log("baked"), (e) => { console.error(e); process.exit(1); });
