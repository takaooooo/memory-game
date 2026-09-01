const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const srcIcon = path.resolve(__dirname, '../icon-512.png');
const resDir = path.resolve(__dirname, '../android/app/src/main/res');

// レガシーアイコン (48dp)
const legacyDensities = [
  { dir: 'mipmap-mdpi',    size: 48 },
  { dir: 'mipmap-hdpi',    size: 72 },
  { dir: 'mipmap-xhdpi',   size: 96 },
  { dir: 'mipmap-xxhdpi',  size: 144 },
  { dir: 'mipmap-xxxhdpi', size: 192 },
];

// Adaptive Icon フォアグラウンドレイヤー (108dp)
const adaptiveDensities = [
  { dir: 'mipmap-mdpi',    size: 108 },
  { dir: 'mipmap-hdpi',    size: 162 },
  { dir: 'mipmap-xhdpi',   size: 216 },
  { dir: 'mipmap-xxhdpi',  size: 324 },
  { dir: 'mipmap-xxxhdpi', size: 432 },
];

async function generate() {
  // レガシーアイコン生成 (API 25以下で使用)
  for (const density of legacyDensities) {
    const outDir = path.join(resDir, density.dir);
    fs.mkdirSync(outDir, { recursive: true });
    for (const target of ['ic_launcher.png', 'ic_launcher_round.png']) {
      await sharp(srcIcon)
        .resize(density.size, density.size)
        .png()
        .toFile(path.join(outDir, target));
      console.log(`${density.dir}/${target} (${density.size}x${density.size})`);
    }
  }

  // Adaptive Icon フォアグラウンド生成 (API 26以上で使用)
  // 108dpキャンバスの中央66dp（約61%）にアイコンを配置
  for (const density of adaptiveDensities) {
    const iconSize = Math.round(density.size * 0.61);
    const padding = Math.round((density.size - iconSize) / 2);
    const outDir = path.join(resDir, density.dir);
    fs.mkdirSync(outDir, { recursive: true });
    await sharp(srcIcon)
      .resize(iconSize, iconSize)
      .extend({
        top: padding,
        bottom: density.size - iconSize - padding,
        left: padding,
        right: density.size - iconSize - padding,
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png()
      .toFile(path.join(outDir, 'ic_launcher_foreground.png'));
    console.log(`${density.dir}/ic_launcher_foreground.png (${density.size}x${density.size})`);
  }

  console.log('\nアイコン生成完了！');
}

generate().catch(err => { console.error(err); process.exit(1); });
