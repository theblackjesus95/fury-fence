// Responsive image generation from the original, versioned project photos.
// Runs during the Netlify build; no image processing runs in customer browsers.
const sharp = require("sharp");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const photos = require("../site/projects.json");
(async () => {
  fs.mkdirSync(path.join(root, "assets"), { recursive: true });
  for (const photo of photos) {
    for (const width of [640, 1280, 1920]) {
      await sharp(path.join(root, photo.source))
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 70 })
        .toFile(path.join(root, `assets/${photo.image}-${width}.webp`));
    }
  }
  // Copy the exact web-size assets from Chris's approved review.
  // The untrimmed source image stays in the private project handoff.
  for (const name of ["fury-fence-logo.webp", "fury-fence-logo-640.webp"]) {
    fs.copyFileSync(path.join(root, "site/brand", name), path.join(root, "assets", name));
  }
  await sharp(path.join(root, "site/brand/favicon.svg")).resize(64, 64)
    .png().toFile(path.join(root, "assets/favicon.png"));
  console.log(
    "Optimized existing project images and logo. Original files retained.",
  );
})();
