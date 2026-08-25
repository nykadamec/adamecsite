import type { Locale } from "./i18n";
import type { RepoSummary } from "./github";
import csProjects from "../i18n/cs.json";
import enProjects from "../i18n/en.json";

const REPOS_META = {
  "openmail-source": {
    fullName: "nykadamec/openmail-source",
    url: "https://github.com/nykadamec/openmail-source",
    homepage: null,
    language: null,
    stars: 0,
    forks: 0,
    updatedAt: "2026-08-24T23:40:18Z",
    topics: ["openmail", "ios", "ipa"],
    isOpenMail: true,
  },
  "openmail_ios_dev": {
    fullName: "nykadamec/openmail_ios_dev",
    url: "https://github.com/nykadamec/openmail_ios_dev",
    homepage: null,
    language: null,
    stars: 0,
    forks: 0,
    updatedAt: "2026-08-17T21:52:46Z",
    topics: ["openmail", "ios", "development"],
    isOpenMail: true,
  },
  "inzoi_canvas": {
    fullName: "nykadamec/inzoi_canvas",
    url: "https://github.com/nykadamec/inzoi_canvas",
    homepage: null,
    language: "JavaScript",
    stars: 0,
    forks: 0,
    updatedAt: "2026-06-13T22:57:15Z",
    topics: ["canvas", "javascript"],
    isOpenMail: false,
  },
} as const;

type ProjectName = keyof typeof REPOS_META;
const projects: { cs: ProjectName[]; en: ProjectName[] } = {
  cs: ["openmail-source", "openmail_ios_dev", "inzoi_canvas"],
  en: ["openmail-source", "openmail_ios_dev", "inzoi_canvas"],
};

export function getProjects(lang: Locale): RepoSummary[] {
  const descriptions = lang === "cs" ? csProjects.projects : enProjects.projects;
  return projects[lang].map((name) => {
    const meta = REPOS_META[name];
    const desc = descriptions[name as keyof typeof descriptions] as {
      description: string;
      fullDescription: string;
    };
    return {
      name,
      fullName: meta.fullName,
      description: desc.description,
      url: meta.url,
      homepage: meta.homepage,
      language: meta.language,
      stars: meta.stars,
      forks: meta.forks,
      topics: [...meta.topics],
      updatedAt: meta.updatedAt,
      isOpenMail: meta.isOpenMail,
    };
  });
}
