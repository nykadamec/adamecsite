# Plán aktualizace: Brand + Projekty + OpenMail

> Rozšiřuje plán `portfolio-adamec-site.md` (z 25. 8. 2026). Starý plán zůstává v plans/ jako historie.

## 1. Cíl aktualizace

Přizpůsobit portfolio reálné identitě majitele **Dominik Adamec** (GitHub: `nykadamec`), zúžit projekty na 3 vybrané a sjednotit brand.

## 2. Rozdíly oproti původnímu plánu

| Oblast | Původně | Nově |
|---|---|---|
| Brand | `nykadamec \| Developer` (jako jeden titulek) | `Dominik Adamec` (velké) + `nykadamec` (malé/muted pod ním) |
| Menu | `Home`, `OpenMail`, `GitHub` | `Home`, `Projekty`, `GitHub` |
| OpenMail stránka | vlastní stránka `/cs/openmail/` a `/en/openmail/` | **smazána** – OpenMail je jen jeden ze 3 projektů |
| Projekty | všech 40 z GitHub API dynamicky | **pouze 3** ručně vybrané (staticky v kódu) |
| Email kontakt | `[email protected]` | `[email protected]` |
| Odkazy na GitHub | `github.com/nykadamec` (obecně) | zůstává `github.com/nykadamec` (je to správné) |

## 3. Rozsah změn (scope)

### 3.1 Texty – `src/i18n/cs.json` a `en.json`
**Změnit klíče:**

- `site.name`: `"nykadamec"` → `"Dominik Adamec"`
- `site.tagline`: `"Developer"` → `"nykadamec"` (zobrazí se jako malé muted pod jménem)
- `site.description`: text zůstává, ale **upravit**:
  - CS: `"Osobní portfolio Dominika Adamec – vývojář, projekty a open-source."`
  - EN: `"Personal portfolio of Dominik Adamec – developer, projects, and open-source."`
- `site.intro`: text zůstává, ale upravit:
  - CS: `"Jsem Dominik Adamec, vývojář pracující na iOS a open-source projektech. Tady najdeš moje vybrané projekty včetně OpenMail a na čem zrovna dělám."`
  - EN: `"I'm Dominik Adamec, a developer working on iOS and open-source projects. Here you'll find my selected projects including OpenMail and what I'm currently working on."`
- `nav.openmail`: **smazat**
- `nav.projects`: **přidat** (nový klíč):
  - CS: `"Projekty"`
  - EN: `"Projects"`
- `home.openmailLabel`: **smazat** (už nepotřeba)
- `home.openmailShortDesc`: **smazat**
- `home.openmailCta`: **smazat**
- `home.featuredTitle`: `"Hlavní projekty"` → zachovat (stále sedí)
- `home.projectsSubtitle`: změnit z `"Všech {count} veřejných repozitářů..."` na:
  - CS: `"Vybrané projekty"`
  - EN: `"Selected projects"`
- `openmail.*`: **VŠECHNY KLÍČE SMAZAT** (pageTitle, heroTitle, heroSubtitle, introTitle, intro, reposTitle, installTitle, installSteps)
- `contact.email`: **přidat** nový klíč pro canonical email:
  - CS: `"Email"`
  - EN: `"Email"`
- `contact.emailLabel`: **přidat** (popis uvnitř karty):
  - CS: `"Otevře mail client"`
  - EN: `"Opens your mail client"`
- `contact.emailValue`: **přidat** (skutečná adresa):
  - CS: `"dominik@adamec.site"`
  - EN: `"dominik@adamec.site"`
- `contact.githubLabel`: **přidat** (popis uvnitř karty):
  - CS: `"Veřejné repozitáře a profil"`
  - EN: `"Public repos and profile"`
- `contact.githubValue`: **přidat** (zobrazované URL):
  - CS: `"github.com/nykadamec"`
  - EN: `"github.com/nykadamec"`

### 3.2 Komponenty

#### a) `src/components/Header.astro`
- **Brand v hlavičce** (změna):
  - Místo: `t('site.name')` (nykadamec) + `t('site.tagline')` (Developer)
  - Nově: `<span class="brand-name">{t('site.name')}</span>` (Dominik Adamec, velké) + `<span class="brand-tagline">{t('site.tagline')}</span>` (nykadamec, malé/muted)
  - Větší brand-name, menší brand-tagline
  - Větší accent kolečko před jménem (8px → 10px)
- **Navigace** (změna):
  - Přidat odkaz `Projekty` → `getRelativeLocaleUrl(lang, '/#projects')` (anchor na sekci)
  - Odebrat `OpenMail` odkaz
  - Pořadí: `Domů`, `Projekty`, `GitHub`
- **Hero CTA** (v Hero.astro): sekundární tlačítko `OpenMail` nahradit za `Projekty` (anchor na `#projects`)

#### b) `src/components/Hero.astro`
- Změnit texty v CTA tlačítkách:
  - Sekundární: `OpenMail` → `Projekty` (anchor `#projects`)
- Upravit eyebrow text podle nového tagline
- H1 zobrazuje `t('site.name')` (tedy "Dominik Adamec") – velké, gradient/accent

#### c) `src/components/Contact.astro`
- **Použít nové i18n klíče**:
  - Title: `t('home.contactTitle')` (beze změny)
  - Description: `t('home.contactText')` (beze změny)
  - Email karta:
    - Label: `t('contact.emailLabel')` ("Otevře mail client")
    - Value: `t('contact.emailValue')` ("dominik@adamec.site")
    - `href="mailto:dominik@adamec.site"` (hardcoded, ne v i18n)
  - GitHub karta:
    - Label: `t('contact.githubLabel')` ("Veřejné repozitáře a profil")
    - Value: `t('contact.githubValue')` ("github.com/nykadamec")
    - `href="https://github.com/nykadamec"` (hardcoded)
- **Přidat 3. kontaktní kanál?** (volitelně, doporučuji ne – pouze Email + GitHub pro jednoduchost)

#### d) `src/components/ProjectCard.astro`
- Beze změn – stále se používá projektová karta
- Přijímá `repo: RepoSummary` – typ zůstává

#### e) `src/components/Footer.astro`
- Beze změn (copyright + built-with)

### 3.3 Stránky

#### a) `src/pages/cs/index.astro` a `src/pages/en/index.astro`
- **Smazat OpenMail featured card** celou sekci (`#openmail`)
  - Ponechat jen: Hero, Projekty (`#projects`), Kontakt (`#contact`)
  - Sekce pořadí: Hero → Projekty → Kontakt
- **Projekty sekce**: nyní zobrazuje **3 vybrané projekty** (staticky, ne z GitHub API)
  - Místo `await fetchGitHubRepos()` a `.map()` – **hardcoded pole 3 projektů**
  - Každý projekt: `{ name, description, url, language, stars, forks, isOpenMail, homepage }`

#### b) `src/pages/cs/openmail.astro` a `src/pages/en/openmail.astro`
- **SMAZAT OBA SOUBORY** (už nepotřeba)

#### c) Nový statický projekt list
- Vytvořit `src/lib/projects.ts` (nový soubor):
  - Exportuje `getProjects(lang: Locale): RepoSummary[]` – vrátí 3 projekty s lokalizovanými popisy
  - Projekty:
    1. **openmail-source**: popis v `i18n/projects.json` nebo v `cs.json` / `en.json` pod novým klíčem `projects.openmail-source.description`
    2. **openmail_ios_dev**: stejně
    3. **inzoi_canvas**: stejně
  - GitHub URL: `https://github.com/nykadamec/{name}`
  - Stars/forks/updated: hardcoded (aktuální data z GitHubu – viz níže)

**Aktuální data z GitHub API (pro referenci):**
- openmail-source: stars=0, forks=0, language=null, updated=2026-08-24
- openmail_ios_dev: stars=0, forks=0, language=null, updated=2026-08-17
- inzoi_canvas: stars=0, forks=0, language=JavaScript, updated=2026-06-13

### 3.4 Knihovny / API

#### a) `src/lib/github.ts` (velká změna)
- **Zachovat** typy `GitHubRepo`, `RepoSummary`, `formatDate()`, `getRepoUrl()`
- **Zachovat** `fetchGitHubRepos()` (může se hodit později, ale momentálně se nepoužívá v homepage)
- **NEBO**: smazat `fetchGitHubRepos()` a nechat jen typy + utility – čistší, ale ztrácíme možnost vrátit se k dynamickému fetchi
- **Doporučení**: ponechat `fetchGitHubRepos()` s poznámkou v kódu, že aktuálně se nepoužívá (projekty jsou statické). V budoucnu snadné obnovit.

#### b) `src/lib/i18n.ts` (beze změn)
- Přidat helper `getProjects(lang)` (nebo to dát do `src/lib/projects.ts`)

### 3.5 Build a nasazení
- Žádné změny v `astro.config.mjs` (sitemap, i18n config zůstává)
- Žádné změny v `_redirects` / `_headers`
- Po implementaci: `npm run build` a ověřit, že build prošel a vše funguje

## 4. Kroky implementace

> 7 kroků. Po každém kontrolní bod se zeptám na schválení.

### Krok 1: Aktualizace i18n JSON souborů
- `cs.json` a `en.json` – upravit/přidat/smazat klíče dle sekce 3.1
- Ověřit: klíče sedí s novým scope

### Krok 2: Vytvoření `src/lib/projects.ts`
- Statický seznam 3 projektů s lokalizovanými popisy
- Funkce `getProjects(lang: Locale): RepoSummary[]`

### Krok 3: Úprava Header a Hero
- Header: brand (Dominik Adamec + nykadamec), menu (Projekty místo OpenMail)
- Hero: text, CTA tlačítka, brand

### Krok 4: Úprava Contact komponenty
- Použít nové email klíče
- `dominik@adamec.site` všude

### Krok 5: Úprava hlavních stránek
- `cs/index.astro` a `en/index.astro`
- Smazat OpenMail featured card
- Použít `getProjects()` místo `fetchGitHubRepos()`

### Krok 6: Smazání OpenMail stránek
- `src/pages/cs/openmail.astro` – smazat
- `src/pages/en/openmail.astro` – smazat

### Krok 7: Build a ověření
- `npm run build` – musí projít
- `npm run dev -- --background` + ověření všech stránek (HTTP 200)
- Sitemap by měl obsahovat jen homepage (cs/, en/) + redirect (/), ne openmail stránky
- Vrať finální shrnutí

## 5. Mimo scope (nebude se dělat)

- Změna brand barev (zůstává fialová)
- Přidání 3. kontaktního kanálu (LinkedIn, Twitter, …)
- Přidání blogu
- Změna technologií (zůstává Astro 7 + Cloudflare Pages)
- Nový design – pouze textové a strukturové změny

## 6. Rizika

| Riziko | Řešení |
|---|---|
| Zapomenuté reference na `t('home.openmailLabel')` apod. | grep přes celý `src/` před commitem |
| Sitemap stále obsahuje `/cs/openmail/` po smazání | `@astrojs/sitemap` regeneruje automaticky; ověřit v kroku 7 |
| Reference na OpenMail v README | aktualizovat README v závěru |

## 7. Kontrolní body

Po každém kroku se zeptám na schválení, než budu pokračovat.
