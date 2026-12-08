// Open Graph images (1200×630), generated at build time with Satori + Sharp. No external requests.
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { ui, type Lang } from '~/i18n/ui';
import { getProjects } from '~/lib/projects';

// Paths relative to the project root: this file is bundled elsewhere during the build.
const font = (p: string) => readFile(join(process.cwd(), 'node_modules', p));

export const getStaticPaths = (async () => {
  const paths: { params: { path: string }; props: { lang: Lang; title?: string; subtitle?: string } }[] = [];
  for (const lang of ['de', 'en'] as const) {
    paths.push({ params: { path: lang }, props: { lang } });
    const { pages } = await getProjects(lang);
    for (const p of pages) {
      paths.push({
        params: { path: `${lang}/${p.slug}` },
        props: { lang, title: p.data.title, subtitle: p.data.subtitle.replace(/\s*\[TODO[^\]]*\]/g, '') },
      });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra: Record<string, unknown> = {}
): Node => ({
  type,
  props: { style, children, ...extra },
});

export const GET: APIRoute = async ({ props }) => {
  const { lang, title, subtitle } = props as { lang: Lang; title?: string; subtitle?: string };
  const t = ui[lang];
  const [inter400, inter500, inter600, photo] = await Promise.all([
    font('@fontsource/inter/files/inter-latin-400-normal.woff'),
    font('@fontsource/inter/files/inter-latin-500-normal.woff'),
    font('@fontsource/inter/files/inter-latin-600-normal.woff'),
    readFile(join(process.cwd(), 'src/assets/foto.jpg')),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;
  const C = { bg: '#FAFAF7', text: '#111111', muted: '#5C5C5C', line: '#E6E4DF', accent: '#0B3D6E' };

  const label = h('div', { display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, color: C.muted }, [
    h('div', { width: 12, height: 12, borderRadius: 99, background: C.accent }),
    h('div', {}, t.hero.label),
  ]);

  const left = title
    ? h('div', { display: 'flex', flexDirection: 'column', flex: 1, paddingRight: 48 }, [
        h('div', { fontWeight: 600, fontSize: 64, lineHeight: 1.08, letterSpacing: -2, color: C.text }, title),
        h('div', { fontSize: 28, lineHeight: 1.4, color: C.muted, marginTop: 24 }, subtitle),
      ])
    : h('div', { display: 'flex', flexDirection: 'column', flex: 1, paddingRight: 48 }, [
        label,
        h(
          'div',
          { fontWeight: 600, fontSize: 96, lineHeight: 1, letterSpacing: -3, color: C.text, marginTop: 28 },
          'Benjamin Mehl'
        ),
        h('div', { fontSize: 28, lineHeight: 1.4, color: C.text, marginTop: 28 }, t.hero.lead),
      ]);

  const tree = h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      flexDirection: 'column',
      background: C.bg,
      fontFamily: 'Inter',
      padding: '64px 72px',
      borderTop: `10px solid ${C.accent}`,
    },
    [
      h('div', { display: 'flex', flex: 1, alignItems: 'center' }, [
        left,
        h('img', { width: 300, height: 375, borderRadius: 20, objectFit: 'cover' }, undefined, {
          src: photoSrc,
          width: 300,
          height: 375,
        }),
      ]),
      h(
        'div',
        {
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: `1px solid ${C.line}`,
          paddingTop: 20,
          fontSize: 22,
          color: C.muted,
        },
        [
          h('div', { fontWeight: 600, fontSize: 26, color: C.text }, title ? 'Benjamin Mehl' : 'benjamin-mehl.de'),
          h('div', { fontWeight: 500 }, title ? 'benjamin-mehl.de' : 'Porsche · BMW · Reitbuch.com'),
        ]
      ),
    ]
  );

  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: inter400, weight: 400, style: 'normal' },
      { name: 'Inter', data: inter500, weight: 500, style: 'normal' },
      { name: 'Inter', data: inter600, weight: 600, style: 'normal' },
    ],
  });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
