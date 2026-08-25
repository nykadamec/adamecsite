/**
 * github.ts – GitHub API klient pro portfolio.
 *
 * Build-time fetch veřejných repozitářů uživatele nykadamec.
 * Cílíme na 60 req/hod rate limit (bez tokenu), proto cacheujeme
 * výsledky na 1 hodinu do `.cache/github-repos.json`.
 * Při selhání sítě/API použijeme starou cache jako fallback,
 * aby build nespadl.
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import type { Locale } from "./i18n";

/** Hrubý tvar z GitHub REST API – jen pole, která potřebujeme. */
interface GitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

/** Interní tvar, se kterým pracují Astro komponenty. */
export interface RepoSummary {
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string; // ISO
  isOpenMail: boolean; // openmail-source || openmail_ios_dev
}

/** Doba, po jejímž uplynutí se cache považuje za neplatnou. */
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hodina

/** Kořen projektu (tam, kde je package.json). */
const PROJECT_ROOT = process.cwd();

/** Cesta k cache souboru – mimo `src/`, mimo `dist/`, v .gitignore. */
const CACHE_DIR = path.join(PROJECT_ROOT, ".cache");
const CACHE_FILE = path.join(CACHE_DIR, "github-repos.json");

/** Cache obálka – uložíme i čas, abychom mohli snadno debugovat. */
interface CacheFile {
  savedAt: string;
  repos: RepoSummary[];
}

/**
 * Zapíše data do cache. Chyby zápisu necháme vyplavat –
 * v nejhorším příští build udělá nový fetch, což je OK.
 */
async function writeCache(repos: RepoSummary[]): Promise<void> {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const payload: CacheFile = { savedAt: new Date().toISOString(), repos };
  await fs.writeFile(CACHE_FILE, JSON.stringify(payload, null, 2), "utf-8");
}

/**
 * Načte cache ze souboru. Vrací `null`, pokud soubor neexistuje,
 * je poškozený nebo nečitelný.
 */
async function readCache(): Promise<CacheFile | null> {
  try {
    const raw = await fs.readFile(CACHE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as CacheFile;
    if (!parsed || !Array.isArray(parsed.repos)) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** Rozhodne, jestli je cache dostatečně čerstvá. */
function isCacheFresh(cache: CacheFile): boolean {
  const saved = new Date(cache.savedAt).getTime();
  if (Number.isNaN(saved)) return false;
  return Date.now() - saved < CACHE_TTL_MS;
}

/**
 * Převede GitHub API payload na náš interní tvar.
 * Tady se taky přidává příznak `isOpenMail`.
 */
function toSummary(repo: GitHubRepo): RepoSummary {
  return {
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description,
    url: repo.html_url,
    homepage: repo.homepage,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    updatedAt: repo.updated_at,
    isOpenMail: repo.name === "openmail-source" || repo.name === "openmail_ios_dev",
  };
}

/**
 * Řazení: OpenMail nahoře, pak podle popularity (stars + forks) sestupně,
 * pak podle data poslední aktualizace sestupně.
 * Stabilní – při shodě rozhodne abecední název.
 */
function sortRepos(repos: RepoSummary[]): RepoSummary[] {
  return [...repos].sort((a, b) => {
    if (a.isOpenMail !== b.isOpenMail) return a.isOpenMail ? -1 : 1;
    const popA = a.stars + a.forks;
    const popB = b.stars + b.forks;
    if (popA !== popB) return popB - popA;
    const updA = new Date(a.updatedAt).getTime();
    const updB = new Date(b.updatedAt).getTime();
    if (updA !== updB) return updB - updA;
    return a.name.localeCompare(b.name);
  });
}

/**
 * Stáhne repozitáře z GitHub API. Vyhazuje chybu při nenulovém statusu.
 * GitHub vyžaduje User-Agent hlavičku – posíláme vlastní.
 */
async function fetchFromApi(): Promise<RepoSummary[]> {
  const url = "https://api.github.com/users/nykadamec/repos?per_page=100&sort=updated";
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "nykadamec-portfolio",
    },
  });

  if (!response.ok) {
    // 403 = rate limit, 404 = user neexistuje… v obou případech chceme fallback.
    throw new Error(
      `GitHub API responded with ${response.status} ${response.statusText}`,
    );
  }

  const data = (await response.json()) as GitHubRepo[];
  const filtered = data.filter((r) => !r.fork && !r.archived);
  return sortRepos(filtered.map(toSummary));
}

/**
 * Veřejná funkce – build-time fetch repozitářů s cache.
 *
 * Logika:
 *  1. Když je cache mladší než 1 hodina, vrať ji rovnou.
 *  2. Jinak zkus API. Pokud uspěje, ulož do cache a vrať.
 *  3. Pokud API selže, použij starou cache jako fallback (klidně prošlou).
 *  4. Pokud není ani cache, vyhoď chybu – to je neřešitelný stav.
 */
export async function fetchGitHubRepos(): Promise<RepoSummary[]> {
  const cache = await readCache();

  if (cache && isCacheFresh(cache)) {
    return sortRepos(cache.repos);
  }

  try {
    const fresh = await fetchFromApi();
    await writeCache(fresh);
    return fresh;
  } catch (err) {
    if (cache) {
      // Logujeme, ale nepanikaříme – build musí projít.
      // eslint-disable-next-line no-console
      console.warn(
        `[github] Fetch selhal, vracím starou cache (${cache.savedAt}):`,
        err instanceof Error ? err.message : err,
      );
      return sortRepos(cache.repos);
    }
    throw err;
  }
}

/**
 * Formátuje ISO datum do lidsky čitelné podoby v daném jazyce.
 * Krátké rozdíly (do 30 dní) vrací relativně ("před 3 dny" / "3 days ago"),
 * starší data vrátí jako klasické datum.
 */
export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;

  const now = Date.now();
  const diffMs = now - date.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  // Krátké rozmezí – relativní formát.
  if (diffDays >= 0 && diffDays < 30) {
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    if (diffDays < 1) {
      const diffHours = Math.max(1, Math.round(diffMs / (1000 * 60 * 60)));
      return rtf.format(-diffHours, "hour");
    }
    return rtf.format(-diffDays, "day");
  }

  // Starší nebo budoucí – klasické datum.
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

/** Vrátí homepage, pokud existuje, jinak GitHub url repozitáře. */
export function getRepoUrl(repo: RepoSummary): string {
  return repo.homepage && repo.homepage.length > 0 ? repo.homepage : repo.url;
}
