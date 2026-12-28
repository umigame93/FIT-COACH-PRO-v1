import { mkdir, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const webDir = resolve(root, 'www');
const files = [
  'index.html',
  'sw.js',
  'manifest.webmanifest',
  'icon.svg',
  'icon-192.png',
  'icon-512.png'
];

await mkdir(webDir, { recursive: true });
for (const file of files) {
  try {
    await copyFile(resolve(root, file), resolve(webDir, file));
    console.log(`Copied ${file}`);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    if (file === 'index.html') throw error;
    console.log(`Skipped optional asset: ${file}`);
  }
}
