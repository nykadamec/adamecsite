# Plán: Osobní dev portfolio – adamec.site

## 1. Cíl projektu

Vytvořit osobní developerské portfolio pro **nykadamec** nasazené na vlastní doméně **adamec.site** přes **Cloudflare Pages**. Web bude:

- staticky generovaný (rychlost, SEO, nízké náklady)
- responzivní (mobile-first)
- vícejazyčný (CZ / EN s přepínačem v hlavičce)
- tmavý minimalistický design
- automaticky načítat veřejné GitHub repozitáře z `nykadamec`
- zvýrazněný projekt **OpenMail** (vlastní stránka)

## 2. Schválený scope (po schválení s uživatelem)

### Obsah
- **Hlavní stránka (`/cs/`, `/en/`)**
  - Hero: jméno, profese (developer), krátké intro
  - Sekce: OpenMail (krátký featured card s odkazem na detail)
  - Sekce: Projekty (všech 40 veřejných repozitářů z GitHub API – build-time fetch)
  - Sekce: Kontakt (email + GitHub link)
- **OpenMail detail stránka (`/cs/openmail/`, `/en/openmail/`)**
  - detailní představení projektu (openMail IPA source pro KSign, ESign, AltStore)
  - seznam repozitářů spojených s OpenMail (`openmail-source`, `openmail_ios_dev`)
  - instalační CTA / download postup

### Technologie
- **Astro 4.x** (výchozí Islands architektura, SSG)
- **TypeScript**
- **astro-i18n** (vestavěná i18n podpora v Astro)
- **Žádný CSS framework** – ruční moderní CSS (proměnné, dark mode, container queries)
- **Fonty**: Inter (UI) + JetBrains Mono (kód) přes `@fontsource`
- **GitHub data**: build-time fetch přes oficiální GitHub REST API (bez tokenu, 60 req/hod rate limit, fallback na cache)

### Hosting
- **Cloudflare Pages** – statický build, globální CDN, zdarma
- Build command: `npm run build`
- Output: `dist/`
- Vlastní doména: `adamec.site` (připravena v Cloudflare)
- Po nasazení: redirect `adamec.site` → `adamec.site/cs/` (default)

### Lokální vývoj
- Vyvíjeno v adresáři projektu (nikoli v `plans/`)
- Node.js 20 LTS
- `npm run dev` → `http://localhost:4321`

## 3. Struktura projektu

```
adamecsite/
├── plans/                          # tento plán
│   └── portfolio-adamec-site.md
├── src/
│   ├── components/
│   │   ├── Header.astro            # logo + lang switcher + nav
│   │   ├── Footer.astro
│   │   ├── ProjectCard.astro
│   │   ├── OpenMailHero.astro
│   │   └── LanguageSwitcher.astro
│   ├── layouts/
│   │   └── BaseLayout.astro        # HTML shell, SEO, meta
│   ├── pages/
│   │   ├── index.astro             # redirect na /cs/
│   │   ├── cs/
│   │   │   ├── index.astro         # hlavní stránka
│   │   │   └── openmail.astro      # detail OpenMail
│   │   └── en/
│   │       ├── index.astro
│   │       └── openmail.astro
│   ├── lib/
│   │   └── github.ts               # GitHub API fetch + cache
│   ├── i18n/
│   │   ├── cs.json
│   │   └── en.json
│   ├── styles/
│   │   └── global.css              # CSS variables, dark mode
│   └── env.d.ts
├── public/
│   ├── favicon.svg
│   └── og-image.png
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── README.md                       # Cloudflare Pages deploy návod
└── .gitignore
```

## 4. Kroky implementace

> Každý krok končí kontrolním bodem pro ověření. Po každém kroku se zastavím a čekám na schválení, než budu pokračovat.

### Krok 0: Inicializace Astro projektu
- `npm create astro@latest` (šablona: minimal)
- Přidat TypeScript strict mode
- Ověřit: `npm run dev` naběhne

### Krok 1: Základní layout + dark mode CSS
- `BaseLayout.astro` – HTML shell, SEO meta, OG tagy
- `global.css` – CSS custom properties pro dark mode
- Inter + JetBrains Mono fonty
- Ověřit: dev server ukazuje tmavou stránku s fontem

### Krok 2: i18n konfigurace
- `astro.config.mjs` – nastavit `i18n` (defaultLocale: cs, locales: cs, en)
- `src/i18n/cs.json` a `en.json` s texty
- Helper `t()` pro překlady
- Ověřit: `/cs/` a `/en/` vrátí správné texty

### Krok 3: Header s LanguageSwitcher
- `Header.astro` – logo "adamec.dev" / "nykadamec", nav (Home, OpenMail, GitHub), lang switcher
- `LanguageSwitcher.astro` – přepíná mezi `/cs/` a `/en/` (zachová aktuální cestu)
- Responzivní: na mobilu hamburger menu
- Ověřit: navigace funguje, jazyk se přepíná

### Krok 4: Hero sekce + úvod
- Hero: jméno (Adam / nykadamec), titulek "Developer", krátké bio
- Překlady textu v `cs.json` / `en.json`
- Ověřit: text se mění podle jazyka

### Krok 5: GitHub fetch + ProjectCard
- `src/lib/github.ts`:
  - fetch `https://api.github.com/users/nykadamec/repos?per_page=100&sort=updated`
  - filtr: `!fork && !archived`
  - seřadit podle hvězdiček + data updatu
  - cache do `node_modules/.cache/github-repos.json` (build-time cache)
- `ProjectCard.astro`:
  - název, popis, jazyk, hvězdičky, odkaz na GitHub + homepage
  - badge "OpenMail" pro `openmail-source` a `openmail_ios_dev`
- Ověřit: stránka zobrazí všech 40 repozitářů, OpenMail má badge

### Krok 6: OpenMail detail stránka
- `/cs/openmail/` a `/en/openmail/`
- Detailní text: co je OpenMail, k čemu slouží (KSign, ESign, AltStore)
- Sekce: dva repozitáře (`openmail-source`, `openmail_ios_dev`) s detaily
- Sekce: instalační postup (odkaz na AltStore, KSign, ESign)
- CTA tlačítka
- Ověřit: detail stránka má plný obsah a CTA

### Krok 7: Footer + Kontakt
- Footer s: GitHub link, email, copyright
- Kontakt sekce na hlavní stránce
- Ověřit: kliknutí na email otevře mail client

### Krok 8: Responzivita a testování
- Mobile (375px, 414px), tablet (768px), desktop (1280px+)
- Hamburger menu na <768px
- Ověřit v Chrome DevTools

### Krok 9: SEO + meta tagy
- OpenGraph, Twitter card, favicon
- robots.txt, sitemap.xml (přes @astrojs/sitemap)
- Ověřit: meta tagy správné v DevTools

### Krok 10: Build test
- `npm run build` → nesmí skončit chybou
- `npm run preview` → ověřit na `localhost:4321` v produkčním režimu
- Ověřit: build OK, statické soubory v `dist/`

### Krok 11: README + Cloudflare Pages deploy návod
- README.md s kroky:
  1. Vytvořit GitHub repo a pushnout kód
  2. Cloudflare Dashboard → Pages → Connect to Git
  3. Build command: `npm run build`, output: `dist`
  4. Custom domain: přidat `adamec.site`
  5. DNS: Cloudflare automaticky nastaví, jen ověřit v Cloudflare DNS zóně
- (Deploy provede uživatel manuálně dle instrukcí)

## 5. Mimo scope (nebude se dělat)

- kontaktní formulář (pouze email link)
- blog / CMS
- analytika (může se přidat později)
- service worker / PWA
- komentáře

## 6. Rizika a řešení

| Riziko | Řešení |
|---|---|
| GitHub API rate limit (60/hod bez tokenu) | Build-time cache; při více buildech za hodinu využít fallback na poslední cache |
| OpenMail screenshoty chybí | Nepoužívat screenshoty, nechat text a CTA. Screenshoty může uživatel doplnit později |
| Domain DNS konfigurace | Uživatel potvrdil, že doména je připravena v Cloudflare – nasazení bude manuální krok v dashboardu |

## 7. Kontrolní body (gates)

Po každém kroku zastavím a zeptám se na pokračování:

- Krok 0: "Můžu pokračovat na krok 1?"
- Krok 1: "Schvaluješ tmavý design? Pokračuji na i18n?"
- Krok 2: "Texty v pořádku? Pokračuji na header?"
- ...
- Krok 10: "Build prošel. Připravím README a skončíme."

## 8. Po dokončení

- Web poběží na `https://adamec.site` (po manuálním deploy uživatelem)
- Uživatel dostane:
  - kompletní kód v adresáři projektu
  - README s deploy instrukcemi
  - tento plán pro budoucí rozšíření
