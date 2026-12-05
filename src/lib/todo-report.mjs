// Astro integration: after a production build, warn with the number of open [TODO: ...] placeholders.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(p);
    else if (entry.name.endsWith('.html')) yield p;
  }
}

export default function todoReport() {
  return {
    name: 'todo-report',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let total = 0;
        const perPage = [];
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          const body = html.slice(html.indexOf('<body')).replace(/<!--[\s\S]*?-->/g, '');
          const n = (body.match(/\[TODO[^\]]*\]/g) || []).length;
          if (n) perPage.push(`${file.slice(root.length)} (${n})`);
          total += n;
        }
        if (total) {
          logger.warn(`${total} offene [TODO]-Platzhalter auf ${perPage.length} Seiten: ${perPage.join(', ')}`);
          logger.warn('Details mit Datei und Zeile: npm run todos');
        } else {
          logger.info('Keine offenen [TODO]-Platzhalter.');
        }
      },
    },
  };
}
