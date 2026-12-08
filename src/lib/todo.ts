// Open [TODO: ...] placeholders in project content: visible (and highlighted) in dev,
// left out of the production build so the live site never shows them.
// The build still reports how many are open; `npm run todos` lists them all.
export const SHOW_TODOS = import.meta.env.DEV;

const TODO = /\s*\[TODO[^\]]*\]/g;

/** The string without placeholders (in production), or undefined if nothing is left. */
export function clean(s: string | undefined): string | undefined {
  if (s === undefined || SHOW_TODOS) return s;
  const left = s
    .replace(TODO, '')
    .replace(/[\s·,;:–-]+$/, '')
    .trim();
  return left || undefined;
}
