/** Podporované jazyky webu; první je výchozí. */
export const LOCALES = ['cs', 'en'];
export const DEFAULT_LOCALE = 'cs';

/** Metadata jazyků: <html lang>, hreflang, og:locale, přepínač jazyka. */
export const LOCALE_META = {
  cs: { htmlLang: 'cs', hreflang: 'cs', ogLocale: 'cs_CZ', short: 'CS', name: 'Čeština' },
  en: { htmlLang: 'en', hreflang: 'en', ogLocale: 'en_US', short: 'EN', name: 'English' },
};
