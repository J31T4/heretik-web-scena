import type { APIRoute } from 'astro';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META } from '../i18n/index.js';
import { INDEXABLE_ROUTES, localizedHref } from '../i18n/routes.js';

// Sitemap z route mapy: INDEXABLE_ROUTES × LOCALES, u každé URL hreflang alternates
// (stejné jako <head> v ScenaLayout). Origin i base path podle aktivního prostředí.
const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://shsheretik.cz')).origin;
  const abs = (route: string, lang: string) => `${origin}${localizedHref(route, lang)}`;

  const urls = LOCALES.flatMap((lang) =>
    INDEXABLE_ROUTES.map((route) => {
      const alternates = [
        ...LOCALES.map((l) => ({ hreflang: LOCALE_META[l].hreflang, href: abs(route, l) })),
        { hreflang: 'x-default', href: abs(route, DEFAULT_LOCALE) },
      ]
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(a.hreflang)}" href="${escapeXml(a.href)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${escapeXml(abs(route, lang))}</loc>\n${alternates}\n  </url>`;
    }),
  ).join('\n');

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
