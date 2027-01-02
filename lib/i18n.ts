import type { Metadata } from "next";

export const LANGS = ["en", "es"] as const;
export type Lang = (typeof LANGS)[number];
type Translated = Record<Lang, string>;

/**
 * Every bilingual page, in menu order. English lives at `path`, Spanish at
 * `/es` + `path`. Pages not listed here (the archive) are English only.
 */
export const PAGES: { path: string; label: Translated }[] = [
  { path: "/", label: { en: "Home", es: "Inicio" } },
  { path: "/about", label: { en: "About", es: "Sobre mí" } },
];

const en = {
  description: "Composer",
  mainNavigation: "Main navigation",
  email: "Email",
  latest: "Latest",
  readMoreAt: "Read more at",
  about: "About",
  heroCaption: "Peter Paul Rubens and Jan Brueghel the Elder, _The Sense of Hearing_ (1617–18)"
};

const es: typeof en = {
  description: "Compositor",
  mainNavigation: "Navegación principal",
  email: "Correo electrónico",
  latest: "Lo último",
  readMoreAt: "Leer más en",
  about: "Sobre mí",
  heroCaption: "Pedro Pablo Rubens y Jan Brueghel el Viejo, _El oído_ (1617–18)"
};

export const dictionaries: Record<Lang, typeof en> = { en, es };

/** All dates use Spanish time, wherever the site is built or served. */
export const TIME_ZONE = "Europe/Madrid";

export const DATE_LOCALES: Translated = { en: "en-GB", es: "es-ES" };

export function localizePath(path: string, lang: Lang): string {
  if (lang === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}

/** The same page in the other language, or null if it has no translation. */
export function getCounterpart(
  pathname: string,
  lang: Lang
): { href: string; lang: Lang } | null {
  const other = lang === "en" ? "es" : "en";
  const page = PAGES.find(({ path }) => localizePath(path, lang) === pathname);
  return page ? { href: localizePath(page.path, other), lang: other } : null;
}

export function siteMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL("https://cerdenia.com"),
    title: "Joshua Cerdenia",
    description: dictionaries[lang].description,
  };
}

/** Canonical and hreflang links for a bilingual page. */
export function pageMetadata(path: string, lang: Lang): Metadata {
  return {
    alternates: {
      canonical: localizePath(path, lang),
      languages: {
        en: localizePath(path, "en"),
        es: localizePath(path, "es"),
        "x-default": localizePath(path, "en"),
      },
    },
  };
}
