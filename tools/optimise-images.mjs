import sharp from 'sharp';
import { readdir, rm, rename } from 'fs/promises';
import path from 'path';

// target width in pixels for each folder
const targets = [
  { dir: 'public/images/species', width: 1600 },
  { dir: 'public/images/zones', width: 1600 },
  { dir: 'public/images', width: 1600 },
  { dir: 'public/images/events', width: 1600 }
];

for (const target of targets) {
  const files = await readdir(target.dir, { withFileTypes: true });

  for (const file of files) {
    if (!file.isFile() || !file.name.endsWith('.jpg')) continue;

    const source = path.join(target.dir, file.name);
    const temp = path.join(target.dir, `tmp-${file.name}`);

    await sharp(source)
      .resize({ width: target.width, withoutEnlargement: true })
      .jpeg({ quality: 75, mozjpeg: true })
      .toFile(temp);

    await rm(source);
    await rename(temp, source);

    console.log(`optimised ${source}`);
  }
}