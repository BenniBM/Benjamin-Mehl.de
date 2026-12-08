// Astro integration for [TODO: ...] placeholders.
// Build: hides them in Markdown (remark-hide-todos) and afterwards warns about any still in the HTML
// (e.g. legal pages, which must be completed rather than hidden).
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import remarkHideTodos from './remark-hide-todos.mjs';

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
      'astro:config:setup': ({ command, updateConfig }) => {
        if (command === 'build') updateConfig({ markdown: { remarkPlugins: [remarkHideTodos] } });
      },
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
          logger.warn(`${total} sichtbare [TODO]-Platzhalter auf ${perPage.length} Seiten: ${perPage.join(', ')}`);
        } else {
          logger.info('Keine sichtbaren [TODO]-Platzhalter.');
        }
        logger.info('Projekt-Platzhalter sind im Build ausgeblendet. Alle offenen TODOs: npm run todos');
      },
    },
  };
}
