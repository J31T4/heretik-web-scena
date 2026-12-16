import { page, asset } from '../utils/paths.js';
import { DEFAULT_LOCALE, LOCALES } from './config.js';

/** Cesty stránek podle klíče a jazyka (bez base path). */
export const ROUTES = {
  home: { cs: '/', en: '/en/' },
  performances: { cs: '/akce/', en: '/en/performances/' },
  about: { cs: '/o-nas/', en: '/en/about/' },
  gallery: { cs: '/galerie/', en: '/en/gallery/' },
  contact: { cs: '/kontakt/', en: '/en/contact/' },
  notFound: { cs: '/404.html', en: '/en/404/' },
};

/** Pořadí položek navigace. */
export const NAV_ROUTES = ['home', 'performances', 'about', 'gallery', 'contact'];

/** Stránky pro sitemap a hreflang (404 mimo). */
export const INDEXABLE_ROUTES = NAV_ROUTES;

/**
 * Href stránky v daném jazyce včetně base path.
 * @param {keyof typeof ROUTES} routeKey
 * @param {'cs' | 'en'} [lang]
 * @returns {string}
 */
export function localizedHref(routeKey, lang = DEFAULT_LOCALE) {
  const path = ROUTES[routeKey]?.[lang] ?? ROUTES[routeKey]?.[DEFAULT_LOCALE];
  if (!path) throw new Error(`Neznámá routa: ${routeKey}`);
  return path.endsWith('.html') ? asset(path) : page(path);
}

/**
 * Druhý jazyk (pro přepínač a hreflang alternates).
 * @param {'cs' | 'en'} lang
 * @returns {'cs' | 'en'}
 */
export function alternateLang(lang) {
  return LOCALES.find((l) => l !== lang) ?? DEFAULT_LOCALE;
}
