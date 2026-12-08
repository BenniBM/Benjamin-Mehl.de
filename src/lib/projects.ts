import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '~/i18n/ui';

export type Project = CollectionEntry<'projects'> & { slug: string; lang: Lang };

/** A project gets its own page if it is featured or has text of its own. */
export const hasPage = (p: Project) => p.data.featured || Boolean(p.body?.trim());

export async function getProjects(lang: Lang) {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${lang}/`));
  const withSlug = all
    .map((p) => ({ ...p, lang, slug: p.id.split('/')[1] }) as Project)
    .sort((a, b) => a.data.order - b.data.order);
  return {
    featured: withSlug.filter((p) => p.data.featured),
    other: withSlug.filter((p) => !p.data.featured),
    /** Projects with a page of their own, in display order */
    pages: withSlug.filter(hasPage),
  };
}
