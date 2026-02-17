import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'www');

const filesToCopy = [
  'index.html',
  'styles.css',
  'main.js',
  'questions.js',
];

async function ensureEmptyDir(dir) {
  await fs.mkdir(dir, { recursive: true });
  // Clear only known outputs to avoid accidental deletes.
  for (const name of ['index.html', 'styles.css', 'main.js', 'questions.js', 'assets']) {
    const p = path.join(dir, name);
    try {
      await fs.rm(p, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
}

async function copyFile(rel) {
  const src = path.join(root, rel);
  const dst = path.join(outDir, rel);
  await fs.copyFile(src, dst);
}

async function copyDir(rel) {
  const src = path.join(root, rel);
  const dst = path.join(outDir, rel);
  await fs.cp(src, dst, { recursive: true });
}

await ensureEmptyDir(outDir);

for (const f of filesToCopy) {
  await copyFile(f);
}

await copyDir('assets');

console.log(`Web assets copied to: ${outDir}`);
