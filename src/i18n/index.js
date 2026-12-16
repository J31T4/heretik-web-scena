import { cs as csTypo } from '../utils/typo.js';
import { DEFAULT_LOCALE } from './config.js';
import cs from './cs.js';
import en from './en.js';

const DICTIONARIES = { cs, en };

/**
 * Slovník pro jazyk (neznámý jazyk → čeština).
 * @param {'cs' | 'en'} [lang]
 */
export function useTranslations(lang = DEFAULT_LOCALE) {
  return DICTIONARIES[lang] ?? DICTIONARIES[DEFAULT_LOCALE];
}

const identity = (text) => text;

/**
 * Typografická funkce jazyka: české nedělitelné mezery pro cs, jinak beze změny.
 * @param {'cs' | 'en'} [lang]
 * @returns {(text: string) => string}
 */
export function typo(lang = DEFAULT_LOCALE) {
  return lang === 'cs' ? csTypo : identity;
}

export { LOCALES, DEFAULT_LOCALE, LOCALE_META } from './config.js';
export { ROUTES, NAV_ROUTES, INDEXABLE_ROUTES, localizedHref, alternateLang } from './routes.js';
