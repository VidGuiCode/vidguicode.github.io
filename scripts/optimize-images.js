/**
 * Image Optimization Script
 * Uses Sharp to optimize images for web
 */

const fs = require('fs');
const path = require('path');

// Try to import sharp, fallback if not installed
let sharp;
try {
  sharp = require('sharp');
} catch (e) {
  console.log('Sharp not installed. Run: npm install sharp');
  process.exit(1);
}

const CONFIG = {
  inputDir: './assets/img/projects',
  outputDir: './assets/img/projects/optimized',
  sizes: [320, 640, 960, 1280, 1920],
  formats: ['webp', 'jpeg'],
  quality: {
    webp: 85,
    jpeg: 90
  }
};

async function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function optimizeImage(inputPath, filename) {
  const ext = path.extname(filename).toLowerCase();
  const name = path.basename(filename, ext);

  // Only process image files
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
    return;
  }

  console.log(`Processing: ${filename}`);

  for (const format of CONFIG.formats) {
    for (const size of CONFIG.sizes) {
      const outputFilename = `${name}-${size}.${format}`;
      const outputPath = path.join(CONFIG.outputDir, outputFilename);

      try {
        await sharp(inputPath)
          .resize(size, null, {
            withoutEnlargement: true,
            fit: 'inside'
          })
          [format]({
            quality: CONFIG.quality[format],
            effort: 6
          })
          .toFile(outputPath);

        const stats = fs.statSync(outputPath);
        console.log(`  ✓ ${outputFilename} (${(stats.size / 1024).toFixed(1)}KB)`);
      } catch (err) {
        console.error(`  ✗ Failed ${outputFilename}:`, err.message);
      }
    }
  }
}

async function main() {
  console.log('🖼️  Image Optimization Started\n');

  await ensureDir(CONFIG.outputDir);

  const files = fs.readdirSync(CONFIG.inputDir);
  const imageFiles = files.filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));

  console.log(`Found ${imageFiles.length} images\n`);

  for (const file of imageFiles) {
    const inputPath = path.join(CONFIG.inputDir, file);
    await optimizeImage(inputPath, file);
    console.log('');
  }

  console.log('✅ Optimization complete!');
}

main().catch(console.error);
