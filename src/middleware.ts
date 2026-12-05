import { defineMiddleware } from 'astro:middleware';

// Wraps every "[TODO ...]" placeholder that appears as visible text inside <body>
// in <mark class="todo">, highlighted yellow (see global.css). Only runs in dev:
// prerendered pages skip it, and the build counts the TODOs instead (src/lib/todo-report.mjs).
const TODO = /\[TODO[^\]]*\]/g;

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  if (!res.headers.get('content-type')?.includes('text/html')) return res;

  const html = await res.text();
  const start = html.indexOf('<body');
  if (start === -1 || !html.includes('[TODO', start)) {
    return new Response(html, res);
  }
  const head = html.slice(0, start);
  // Only touch text between tags, never attribute values or script/style content.
  let inRaw = false;
  const body = html.slice(start).replace(/(<[^>]*>)|([^<]+)/g, (m, tag, text) => {
    if (tag) {
      if (/^<(script|style)\b/i.test(tag)) inRaw = true;
      else if (/^<\/(script|style)/i.test(tag)) inRaw = false;
      return tag;
    }
    return inRaw ? text : text.replace(TODO, (t: string) => `<mark class="todo">${t}</mark>`);
  });
  return new Response(head + body, res);
});
