/**
 * SVG Optimization Script
 * Uses SVGO to clean and optimize SVG files
 */

const fs = require('fs');
const path = require('path');

let svgo;
try {
  const { optimize } = require('svgo');
  svgo = optimize;
} catch (e) {
  console.log('SVGO not installed. Run: npm install svgo');
  process.exit(1);
}

const CONFIG = {
  inputDir: './assets/img',
  outputDir: './assets/img/optimized'
};

const svgoConfig = {
  plugins: [
    { name: 'preset-default' },
    { name: 'removeDimensions', active: true },
    { name: 'addAttributesToSVGElement', params: { attributes: [{ xmlns: 'http://www.w3.org/2000/svg' }] } }
  ]
};

async function optimizeSvg(inputPath, filename) {
  const svgContent = fs.readFileSync(inputPath, 'utf8');

  try {
    const result = svgo(svgContent, svgoConfig);

    const outputPath = path.join(CONFIG.outputDir, filename);
    fs.writeFileSync(outputPath, result.data);

    const originalSize = Buffer.byteLength(svgContent, 'utf8');
    const optimizedSize = Buffer.byteLength(result.data, 'utf8');
    const savings = ((originalSize - optimizedSize) / originalSize * 100).toFixed(1);

    console.log(`✓ ${filename} (${savings}% smaller)`);
  } catch (err) {
    console.error(`✗ Failed ${filename}:`, err.message);
  }
}

async function findSvgFiles(dir, files = []) {
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory() && !fullPath.includes('optimized')) {
      await findSvgFiles(fullPath, files);
    } else if (item.endsWith('.svg')) {
      files.push(fullPath);
    }
  }

  return files;
}

async function main() {
  console.log('🔧 SVG Optimization Started\n');

  if (!fs.existsSync(CONFIG.outputDir)) {
    fs.mkdirSync(CONFIG.outputDir, { recursive: true });
  }

  const svgFiles = await findSvgFiles(CONFIG.inputDir);
  console.log(`Found ${svgFiles.length} SVG files\n`);

  for (const file of svgFiles) {
    const filename = path.basename(file);
    await optimizeSvg(file, filename);
  }

  console.log('\n✅ SVG optimization complete!');
}

main().catch(console.error);
