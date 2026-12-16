# SHŠ Heretik Web

Moderní web pro skupinu historického a scénického šermu SHŠ Heretik (Mohelnice).

## Technologie

- **Astro 7** – static site generator
- **Pure CSS** – bez frameworků (soubor `src/styles/scena.css`)
- **JavaScript** – progresivní vylepšení (menu, lightbox, reveal, Instagram feed)

## Produkční a testovací nasazení

Web buildí pro **dvě prostředí z jednoho repa** (`astro.config.mjs`):

| Prostředí | site | base | Jak se zapne |
|---|---|---|---|
| **Produkce** – `https://shsheretik.cz` | `https://shsheretik.cz` | `/` | výchozí `npm run build` |
| **GitHub Pages** (test) – `https://j31t4.github.io/heretik-web-scena/` | `https://j31t4.github.io` | `/heretik-web-scena` | `PUBLIC_SITE_URL` + `PUBLIC_BASE_PATH` |

Produkční build je **výchozí**. GitHub Pages build se zapne explicitními proměnnými:

```bash
# Produkční build (shsheretik.cz — canonical, og:, sitemap, robots)
npm run build

# Testovací build (GitHub Pages subcesta — canonical/og:/sitemap s /heretik-web-scena/)
PUBLIC_SITE_URL=https://j31t4.github.io PUBLIC_BASE_PATH=/heretik-web-scena npm run build
```

Podporované proměnné prostředí:

- `PUBLIC_SITE_URL` – absolutní base URL webu (default `https://shsheretik.cz`)
- `PUBLIC_BASE_PATH` – subcesta, na které web běží (default `/`)
- `CF_PAGES` – pokud je nastaveno Cloudflare Pages (base zůstává `/`)

Všechna metadata (canonical, `og:url`, `og:image`, sitemap, robots, JSON-LD) se
generují ze stejné konfigurace – `robots.txt` a `sitemap.xml` nejsou ruční soubory,
ale endpointy v `src/pages/`.

> **DNS, vlastní doména a HTTPS certifikát se nastavují u poskytovatele hostingu**
> (např. Wedos / Forpsi / active24) – nelze je změnit jen úpravou repozitáře.
> Po registraci domény a nahrání buildu na hosting je potřeba nastavit DNS záznam
> a HTTPS ručně u registrátora / hostingu.

## Vývoj

### Požadavky

- Node.js **>= 22.12** (viz `.node-version` a `engines` v `package.json`)

### Instalace

```bash
npm install
```

### Lokální vývoj

```bash
npm run dev
```

Web poběží na `http://localhost:4321`

### Build pro produkci

```bash
npm run build
```

Výstup v `dist/` složce.

### Preview buildu

```bash
npm run preview
```

## Struktura projektu

```
heretik-web/
├── src/
│   ├── components/      # Header, Footer, Hero, Picture, Instagram feed, atd.
│   ├── data/            # Sdílená data (site.js – navigace, kontakty, sociální sítě; gallery.js – fotky galerie)
│   ├── i18n/            # Slovníky cs/en, mapa URL, jazyková konfigurace, runtime stringy pro JS
│   ├── layouts/         # ScenaLayout (hlavní layout)
│   ├── pages/           # Tenké obálky stránek (CS) + en/ (EN), robots.txt, sitemap.xml
│   ├── views/           # Obsah stránek (HomeView, AboutView, …) s prop lang
│   ├── scripts/         # site.js, reveal.js (progresivní vylepšení)
│   ├── styles/          # scena.css (tokeny + základ), scena-components.css (kicker, pergamen, FAB, .link-u, .link-more)
│   └── utils/           # paths.js (base-prefix), typo.js (česká mikrotypografie)
├── public/
│   ├── images/opt/      # Optimalizované webové assety (webp + jpg, generované skriptem)
│   └── logo.svg         # Logo skupiny
├── assets-src/
│   └── originals/       # Původní fotografie (zůstávají v Gitu, nekopírují se do dist/)
├── scripts/
│   └── optimize-images.py  # Generuje responzivní varianty obrázků (480/800/1200/plná) a portrétní výřezy hero
└── dist/                # Build výstup (po npm run build)
```

## Divadelní systém a design

**Navigace:** Domů, Vystoupení (`/akce`), O nás, Galerie, Kontakt (`src/data/site.js`).

**Dějství a scény.** Každá stránka je jedno dějství (kicker v hlavičce): úvod a `/akce`
„I. dějství“, `/o-nas` „II. dějství“, `/galerie` „III. dějství“, `/kontakt` „Finále“.
Sekce uvnitř podstránky jsou „1. scéna“, „2. scéna“… Kicker je `.kicker > .kicker__act + .kicker__label`.

**Vzor hlavičky sekce** (`scena.css`): `.section-head` → `.kicker` → `h2.section-title`
→ volitelně `<Blade />` → `.section-subtitle`. Modifikátor `.section-head--split`
(od 900 px titulek vlevo, `.section-head__aside` s podtitulkem/odkazem vpravo;
`.section-head__aside--end` zarovná doprava).

**Pomocné třídy** (`scena-components.css`):
- `.link-u` + `.link-u__t` – textový odkaz s animovaným podtržením,
- `.link-more` – odkaz „víc“ (text + šipka v rámečku), používá se s `.link-u`,
- `.paper` – pergamenová plocha, `.spot` – spotlight za ukazatelem, `.sr-only`.

**Tokeny** (`scena.css`): `--accent-text` (karmín pro text/čáry na tmavém, ≈ 6 : 1),
`--edge-light` (světlá hrana shora), `--shadow-card`, `--shadow-card-hover` (hloubka karet).
Obrysová čísla (`-webkit-text-stroke`) jsou dekorativní, `aria-hidden`.

**ScenaPageHero** (`variant`: `standard` | `split` | `minimal`) má volitelný prop `emblem`
`{ value, caption }` – obrysový údaj (na `/o-nas` rok vzniku 2020, na `/galerie` počet fotek
spočítaný z `src/data/gallery.js`). H1 je ve všech variantách verzálkami (CSS).

**ScenaCTA** (finále, rezervace) – props `act` (default „Finále“), `label` („Rezervace“),
`title`, `titleAccent`, `subtitle`. Používá se na úvodu, `/akce`, `/o-nas`
a `/galerie` (s vlastními titulky). `/kontakt` a 404 jsou bez CTA a bez plovoucího tlačítka
(`fab={false}` v `ScenaLayout`).

**ScenaLayout** má prop `image` `{ src, width, height, alt }` pro `og:image` / `twitter:image`
(default `hero-1.jpg`); každá stránka předává fotku odpovídající obsahu.

**Hero – portrétní výřezy.** Pro mobilní portrét se generují výřezy 9:16 pro `hero-1` a `hero-2`:

```bash
python3 scripts/optimize-images.py --only-portrait
```

**Tisk.** `@media print` v `scena.css` skryje dekorace (zrno, opona, lightbox, Instagram…),
vynutí tmavý text na bílém a zamezí lámání karet přes stránky.

**Galerie** nezobrazuje popisky fotek (alt texty slouží jen čtečkám); lightbox ukazuje
číslo/počítadlo a prochází jen prvky s `data-lightbox`.

## Editace obsahu

Texty jsou ve slovnících `src/i18n/cs.js` (čeština) a `src/i18n/en.js` (angličtina) –
oba mají stejný tvar klíčů, při úpravě textu je potřeba změnit obě verze.
Markup stránek je v `src/views/*View.astro`, komponenty v `src/components/`.
Společné údaje (kontaktní e-mail, Instagram handle, sociální sítě, navigace)
jsou centrálně v `src/data/site.js` – jeden zdroj pravdy.

### Jazykové verze (CS / EN)

| Stránka | CS | EN |
|---|---|---|
| Domů | `/` | `/en/` |
| Vystoupení | `/akce/` | `/en/performances/` |
| O nás | `/o-nas/` | `/en/about/` |
| Galerie | `/galerie/` | `/en/gallery/` |
| Kontakt | `/kontakt/` | `/en/contact/` |
| 404 | `/404.html` | `/en/404/` (noindex) |

- `src/i18n/routes.js` – mapa URL obou jazyků; odkazy vždy přes `localizedHref(klíč, lang)` (respektuje base path).
- `src/i18n/config.js` – seznam jazyků, `og:locale`, hreflang.
- `src/i18n/runtime.js` – malý slovník pro klientský JS (menu, kopírování e-mailu, Instagram feed).
- Komponenty i views mají prop `lang` (`'cs'` výchozí); `src/pages/*.astro` a `src/pages/en/*.astro` jsou tenké obálky.
- Layout generuje `<html lang>`, `og:locale(:alternate)`, canonical a `hreflang` (cs / en / x-default → CS);
  sitemap obsahuje obě verze s `xhtml:link` alternates.
- Přepínač CS / EN je v hlavičce (desktop vpravo, v burger menu pod CTA) a vede na ekvivalentní stránku.
- Hosting servíruje pro neexistující URL jen kořenový `404.html` (česky); EN verze 404 je dosažitelná přepínačem.

Fotky se přidávají jako originály do `assets-src/originals/`, pak se spustí
`python3 scripts/optimize-images.py`, který vygeneruje responzivní varianty
(480 / 800 / 1200 / plná šířka, vždy WebP + JPEG) do `public/images/opt/` –
ty se teprve kopírují do buildu.

## CI

GitHub Actions workflow (`.github/workflows/build.yml`) ověřuje, že se projekt
sestaví: Node 22, `npm ci`, `npm run build`. Automatický deployment **není**
součástí CI.

## Deployment

### Produkce (shsheretik.cz)

1. `npm run build` (výchozí konfigurace → `https://shsheretik.cz`)
2. Nahraj obsah `dist/` na hosting (FTP / VPS / Pages)
3. U poskytovatele nastav DNS, custom domain a HTTPS certifikát

### GitHub Pages (testovací)

```bash
PUBLIC_SITE_URL=https://j31t4.github.io PUBLIC_BASE_PATH=/heretik-web-scena npm run build
```

## Status

✅ 5 stránek (Domů, Vystoupení, O nás, Galerie, Kontakt) + 404 — „PŘEDSTAVENÍ ZAČÍNÁ"
✅ Responzivní design, tmavý divadelní motiv, vlastní fonty (swap)
✅ Lightbox, mobilní menu (focus trap + no-JS fallback), reduced-motion, WCAG AA
✅ Responzivní obrázky (srcset/sizes), IG feed s ošetřením chyb
⏳ Nákup domény .cz + DNS a HTTPS u poskytovatele hostingu
