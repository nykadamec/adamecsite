# nykadamec — Portfolio

Osobní developerské portfolio **Dominika Adamec** (GitHub: `nykadamec`) nasazené na **[adamec.site](https://adamec.site)**. Staticky generovaný web s vícejazyčnou podporou (CZ / EN), tmavým minimalistickým designem a staticky vybraným seznamem 3 hlavních projektů.

> Personal developer portfolio of **Dominik Adamec** (GitHub: `nykadamec`) deployed on **[adamec.site](https://adamec.site)**. Statically generated, bilingual (CZ/EN), dark minimalist design, with a curated list of 3 featured projects.

---

## Tech stack

- **[Astro 7](https://astro.build)** – statický generátor, Islands architektura, SSG
- **TypeScript** – striktní typování
- **Cloudflare Pages** – hosting + globální CDN (zdarma)
- **Vanilla CSS** – vlastní CSS proměnné, dark mode, responzivní layout (žádný framework)
- **Statické projekty** – seznam 3 vybraných projektů uložen přímo v `src/lib/projects.ts`

---

## Lokální vývoj

### Požadavky
- **Node.js ≥ 20** (doporučeno LTS)
- **npm** (součást Node.js)

### Příkazy

```sh
# 1. Instalace závislostí
npm install

# 2. Spuštění dev serveru
npm run dev
# → http://localhost:4321

# 3. Produkční build
npm run build
# → výstup v ./dist/

# 4. Náhled produkčního buildu lokálně
npm run preview
# → http://localhost:4321 (s obsahem z ./dist/)
```

| Příkaz               | Akce                                                    |
| :------------------- | :------------------------------------------------------ |
| `npm install`        | Instalace závislostí                                    |
| `npm run dev`        | Dev server na `http://localhost:4321`                   |
| `npm run build`      | Produkční build do `./dist/`                            |
| `npm run preview`    | Náhled buildu lokálně                                   |
| `npm run astro ...`  | CLI příkazy Astro (`astro add`, `astro check`…)         |

---

## Struktura projektu

```
adamecsite/
├── plans/                          # plány projektu
├── public/                         # statické soubory (kopírují se do dist/)
│   ├── _redirects                  # Cloudflare Pages redirects
│   ├── _headers                    # Cloudflare Pages cache headers
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── og-image.svg                # OpenGraph náhledový obrázek
│   └── robots.txt
├── src/
│   ├── components/                 # Astro komponenty
│   │   ├── Header.astro            # logo + navigace + jazykový přepínač
│   │   ├── Footer.astro
│   │   ├── Hero.astro              # hlavní sekce – jméno, profese, intro
│   │   ├── Contact.astro           # kontakt sekce
│   │   ├── Section.astro           # obecná sekce
│   │   ├── ProjectCard.astro       # karta jednoho projektu
│   │   └── LanguageSwitcher.astro  # přepínač jazyků
│   ├── layouts/
│   │   └── BaseLayout.astro        # HTML shell, SEO, meta tagy
│   ├── pages/
│   │   ├── index.astro             # root → meta refresh na /cs/
│   │   ├── cs/
│   │   │   └── index.astro         # hlavní stránka (CZ)
│   │   └── en/
│   │       └── index.astro         # hlavní stránka (EN)
│   ├── lib/
│   │   ├── github.ts               # GitHub API helper (typ + utility)
│   │   ├── projects.ts             # statický seznam 3 vybraných projektů
│   │   └── i18n.ts                 # pomocník pro práci s překlady
│   ├── i18n/
│   │   ├── cs.json                 # české překlady
│   │   └── en.json                 # anglické překlady
│   ├── styles/
│   │   └── global.css              # CSS proměnné, dark mode, layout
│   └── env.d.ts
├── astro.config.mjs                # konfigurace Astro
├── tsconfig.json
├── package.json
└── README.md                       # tento soubor
```

---

## i18n (vícejazyčnost)

Web je dvojjazyčný:

- **Výchozí jazyk**: `cs` (čeština)
- **Sekundární jazyk**: `en` (angličtina)
- Routování: `prefixDefaultLocale: true` → `/cs/...` a `/en/...`
- Kořen `/` provede **301 redirect** na `/cs/` (viz `public/_redirects`)

### Jak funguje

1. Překlady jsou uloženy v `src/i18n/{cs,en}.json` jako klíč → text
2. Komponenty načítají překlady přes helper `src/lib/i18n.ts` (funkce `useTranslations(lang)`)
3. Při buildu se vygenerují statické stránky pro každý locale
4. Přepínač jazyků v headeru mění URL prefix (`/cs/` ↔ `/en/`)

### Přidání nového překladu

1. Otevři `src/i18n/cs.json` a `src/i18n/en.json`
2. Přidej **stejný klíč** do obou souborů (jinak spadne typová kontrola)
3. V komponentě použij: `t('klic.ktery.jsi.pridal')`

### Přidání dalšího jazyka (např. `de`)

1. Přidej `de` do `locales` v `astro.config.mjs` (`i18n.locales`)
2. Přidej `de` do `i18n.locales` v sitemap konfiguraci
3. Vytvoř `src/i18n/de.json` (zkopíruj strukturu z `en.json`)
4. Přidej složku `src/pages/de/` se stránkami
5. Rozšiř `LanguageSwitcher.astro` o novou vlajku/zkratku

---

## Projekty (statický seznam)

Seznam projektů na hlavní stránce je **statický** – 3 vybrané projekty uložené v `src/lib/projects.ts`:

1. **openmail-source** – open-source IPA pro OpenMail
2. **openmail_ios_dev** – vývojářská větev OpenMail pro iOS
3. **inzoi_canvas** – interaktivní canvas aplikace

Lokalizované popisy projektů jsou v `src/i18n/{cs,en}.json` pod klíčem `projects.{name}.description` a `projects.{name}.fullDescription`.

### Přidání nového projektu

1. Otevři `src/lib/projects.ts` a přidej nový záznam do `REPOS_META` (jméno, URL, stars, forks, language, updatedAt, topics, isOpenMail)
2. Přidej název projektu do pole `projects.cs` i `projects.en`
3. Doplň lokalizované popisy do `src/i18n/cs.json` a `en.json` pod `projects.{name}`

---

## Nasazení na Cloudflare Pages

> Deploy provedeš **manuálně** přes Cloudflare Dashboard. Nepotřebuješ Wrangler ani CLI.

### Předpoklady
- Účet na [Cloudflare](https://dash.cloudflare.com/sign-up) (zdarma)
- GitHub repo s tímto kódem (viz krok 1 níže)
- Doména `adamec.site` přidaná v Cloudflare (viz sekce „Vlastní doména")

### Krok 1: Vytvoř GitHub repo a pushni kód

```sh
# inicializace (pokud ještě není git repo)
git init
git add .
git commit -m "Initial portfolio build"

# připojení ke vzdálenému repozitáři
git remote add origin https://github.com/nykadamec/adamecsite.git
git branch -M main
git push -u origin main
```

> Tip: Vytvoř repo na <https://github.com/new> (soukromý nebo veřejný – podle preference).

### Krok 2: Připoj repo k Cloudflare Pages

1. Jdi na **[Cloudflare Dashboard → Workers & Pages → Pages](https://dash.cloudflare.com/?to=/:account/pages)**
2. Klikni **Create application → Pages → Connect to Git**
3. Autorizuj Cloudflare pro přístup k tvým GitHub repozitářům
4. Vyber repo **`nykadamec/adamecsite`**
5. Klikni **Begin setup**

### Krok 3: Nastav build

| Pole                | Hodnota            |
| :------------------ | :----------------- |
| **Project name**    | `adamec-site` (nebo jiný) |
| **Production branch** | `main`           |
| **Build command**   | `npm run build`    |
| **Build output directory** | `dist`     |
| **Root directory**  | `/` (prázdné)      |
| **Environment variables** | žádné       |

Klikni **Save and Deploy**. První build trvá 1–3 minuty.

### Krok 4: Vlastní doména `adamec.site`

1. V Pages projektu jdi na **Custom domains** (v postranním menu)
2. Klikni **Set up a custom domain**
3. Zadej **`adamec.site`** a **`www.adamec.site`** (oboje – pro kanonizaci)
4. Cloudflare automaticky přidá DNS záznamy (CNAME) – **stačí potvrdit**

> **DNS**: Pokud je doména `adamec.site` již v Cloudflare (měla by být), DNS se nastaví automaticky. Pokud ne, Cloudflare ti ukáže přesné CNAME záznamy, které musíš přidat v sekci **DNS** u domény.

### Krok 5: Ověř nasazení

Po dokončení deploye by měl web fungovat na:
- **`https://adamec.site`** → redirect na `/cs/`
- **`https://adamec.site/cs/`** → česká verze
- **`https://adamec.site/en/`** → anglická verze

---

## Redirects a cache headers

### `public/_redirects`

```
/  /cs/  301
```

Redirect z kořene na českou verzi (HTTP 301 = trvalý). Všechny ostatní cesty (`/cs/`, `/en/`…) servíruje Cloudflare Pages automaticky jako statické soubory – není třeba je explicitně vypisovat.

### `public/_headers`

```
/*.css
  Cache-Control: public, max-age=31536000, immutable

/*.js
  Cache-Control: public, max-age=31536000, immutable

/*.svg
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
```

Statické assety (`*.css`, `*.js`, `*.svg`, fonty) mají **1 rok cache** s `immutable` – soubory se nikdy nezmění bez změny URL (Astro automaticky přidává content hash do názvů). Pro HTML stránky se cache nepíše – vždy se načítá aktuální verze.

---

## Customizace

### Změna textů

1. **Hlavní texty** (hero, sekce, tlačítka) → `src/i18n/cs.json` a `src/i18n/en.json`
2. **Statické texty v komponentách** → přímo v příslušném `src/components/*.astro`
3. Po změně: `npm run build` (nebo `npm run dev` pro hot reload)

### Změna brand kontaktů

Email a GitHub URL jsou uloženy v `src/components/Contact.astro` (hardcoded `mailto:` a `https://`) a popisky v `src/i18n/{cs,en}.json` pod klíčem `contact.*`.

### Změna barev

Barvy jsou definované jako **CSS proměnné** v `src/styles/global.css`. Klíčové proměnné:

```css
:root {
  --color-bg: ...;        /* pozadí */
  --color-fg: ...;        /* text */
  --color-accent: ...;    /* akcenty, odkazy, tlačítka */
  --color-muted: ...;     /* sekundární text */
  --color-border: ...;    /* ohraničení */
}
```

Uprav hodnoty a rebuildni (`npm run build`).

### Změna `site` URL (např. jiná doména)

V `astro.config.mjs` změň:
```js
site: 'https://adamec.site',  // → tvoje doména
```

Nezapomeň aktualizovat i `public/_redirects` (cíl `/cs/`) a Custom domain v Cloudflare Dashboardu.

---

## SEO

- **Sitemap** se generuje automaticky (`@astrojs/sitemap`) → `dist/sitemap-index.xml` + jazykové varianty
- **robots.txt** v `public/` povoluje vše a odkazuje na sitemap
- **OG image** (`public/og-image.svg`) + OpenGraph meta tagy v `BaseLayout.astro`
- Kanonické URL adresy nastavené podle locale

---

## License

MIT — klidně použij jako základ pro své vlastní portfolio. Pokud ho použiješ, oceníme credit 🙂

---

## Užitečné odkazy

- [Astro dokumentace](https://docs.astro.build)
- [Cloudflare Pages dokumentace](https://developers.cloudflare.com/pages/)
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [GitHub REST API – Repositories](https://docs.github.com/en/rest/repos/repos)
