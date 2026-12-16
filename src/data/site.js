import { localizedHref, NAV_ROUTES, useTranslations } from '../i18n/index.js';

/**
 * Navigace v jazyce stránky.
 * @param {'cs' | 'en'} [lang]
 * @returns {{ key: string, href: string, label: string }[]}
 */
export function getNavigation(lang = 'cs') {
  const t = useTranslations(lang);
  return NAV_ROUTES.map((key) => ({ key, href: localizedHref(key, lang), label: t.nav.items[key] }));
}

/** Lokalita (patička, hlavička, Instagram). */
export function getSiteLocation(lang = 'cs') {
  return useTranslations(lang).meta.location;
}

// Kontaktní e-mail – jediný zdroj pravdy (patička, kontakt, JSON-LD).
export const contactEmail = 'heretikmohelnice@gmail.com';

export const socialLinks = [
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com/Heretik2020/',
    handle: 'facebook.com/Heretik2020',
    ariaLabel: 'Facebook – SHŠ Heretik',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/heretik_z.s._/',
    handle: '@heretik_z.s._',
    ariaLabel: 'Instagram – SHŠ Heretik',
  },
];
