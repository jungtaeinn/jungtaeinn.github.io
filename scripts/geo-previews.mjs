import { mkdir, readdir } from 'node:fs/promises';
import sharp from 'sharp';

const dir = 'public/images/posts/agentic-geo-sulwhasoo';
await mkdir(dir + '/mobile', { recursive: true });
// The six opening thumbnails occupy less than a quarter of the tour width.
// Preserve the original files for desktop and the full-screen viewer.
for (const name of await readdir(dir)) {
  if (!/^asset-\d+\.(jpeg|webp|png)$/.test(name)) continue;
  const width = /^asset-2[0-5]\./.test(name) ? 360
    : /^asset-(58|59|60|61)\./.test(name) ? 720
    : 1200;
  const image = sharp(dir + '/' + name);
  if ((await image.metadata()).width <= width) continue;
  await image.resize({ width }).webp({ lossless: true, effort: 3 })
    .toFile(dir + '/mobile/' + name + '.webp');
}
