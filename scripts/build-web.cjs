// Web資産を dist/ に組み立てる（単一HTMLアプリ用）。
// memory-game.html を index.html にリネームコピーし、付随アセットをコピーする。
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

// メインHTML → index.html
fs.copyFileSync(path.join(root, 'memory-game.html'), path.join(dist, 'index.html'));

// 付随アセット（存在するものだけコピー）
const assets = ['manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png', 'privacy-policy.html'];
for (const a of assets) {
  const src = path.join(root, a);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(dist, a));
    console.log(`copied: ${a}`);
  }
}

console.log('web build -> dist/');
