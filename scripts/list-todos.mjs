// Lists every open [TODO ...] placeholder in src/ with file and line.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const exts = ['.astro', '.md', '.mdx', '.ts', '.mjs'];
const skip = ['src/middleware.ts', 'src/lib/todo-report.mjs'];

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (exts.some((x) => e.name.endsWith(x))) yield p;
  }
}

let count = 0;
for await (const file of walk(join(root, 'src'))) {
  const rel = relative(root, file);
  if (skip.includes(rel)) continue;
  (await readFile(file, 'utf8')).split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/\[TODO[^\]]*\]/g)) {
      count++;
      console.log(`${rel}:${i + 1}  ${m[0]}`);
    }
  });
}
console.log(`\n${count} offene TODOs`);
