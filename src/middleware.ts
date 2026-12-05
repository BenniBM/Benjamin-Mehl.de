import { defineMiddleware } from 'astro:middleware';

// Wraps every "[TODO ...]" placeholder that appears as visible text inside <body>
// in <mark class="todo">, highlighted yellow (see global.css). Only runs in dev:
// prerendered pages skip it, and the build counts the TODOs instead (src/lib/todo-report.mjs).
const TODO = /\[TODO[^\]]*\]/g;
const RAW = /(<(script|style|template)\b[\s\S]*?<\/\2>|<!--[\s\S]*?-->)/i;

const markText = (html: string) =>
  // Only text between tags; tags and their attribute values stay untouched.
  html.replace(/(<[^>]*>)|([^<]+)/g, (_m, tag: string | undefined, text: string | undefined) =>
    tag ? tag : text!.replace(TODO, (t) => `<mark class="todo">${t}</mark>`)
  );

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  if (!res.headers.get('content-type')?.includes('text/html')) return res;

  const html = await res.text();
  const start = html.indexOf('<body');
  if (start === -1 || !html.includes('[TODO', start)) {
    return new Response(html, res);
  }
  // Split off script/style blocks and comments first: they may contain "<" and must not change.
  const parts = html.slice(start).split(RAW);
  let body = '';
  for (let i = 0; i < parts.length; i += 3) {
    body += markText(parts[i]) + (parts[i + 1] ?? '');
  }
  return new Response(html.slice(0, start) + body, res);
});
