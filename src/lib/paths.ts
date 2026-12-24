import type { Lang } from "../i18n/ui";

const base = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

function withSlash(path: string): string {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function withBase(path: string): string {
  if (/^https?:\/\//.test(path) || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path;
  }
  const clean = withSlash(path.startsWith("/") ? path : `/${path}`);
  if (clean === "/") return base;
  return `${base}${clean.replace(/^\//, "")}`;
}

export function homePath(lang: Lang): string {
  return lang === "fr" ? withBase("/") : withBase("/en/");
}

export function aboutPath(lang: Lang): string {
  return lang === "fr" ? withBase("/a-propos/") : withBase("/en/about/");
}

export function cvPath(lang: Lang): string {
  return lang === "fr" ? withBase("/cv/") : withBase("/en/cv/");
}

export function contactPath(lang: Lang): string {
  return lang === "fr" ? withBase("/contact/") : withBase("/en/contact/");
}

export function projectPath(lang: Lang, slug: string): string {
  return lang === "fr"
    ? withBase(`/projets/${slug}/`)
    : withBase(`/en/projects/${slug}/`);
}

/** Map the current path to the equivalent page in the other language. */
export function alternatePath(pathname: string, target: Lang): string {
  const basePath = base === "/" ? "" : base.replace(/\/$/, "");
  let path = pathname;
  if (basePath && path.startsWith(basePath)) {
    path = path.slice(basePath.length) || "/";
  }
  path = path.replace(/\/$/, "") || "/";

  const projectFr = path.match(/^\/projets\/([^/]+)$/);
  const projectEn = path.match(/^\/en\/projects\/([^/]+)$/);
  const slug = projectFr?.[1] ?? projectEn?.[1];
  if (slug) return projectPath(target, slug);

  if (path === "/" || path === "/en") return homePath(target);
  if (path === "/a-propos" || path === "/en/about") return aboutPath(target);
  if (path === "/cv" || path === "/en/cv") return cvPath(target);
  if (path === "/contact" || path === "/en/contact") return contactPath(target);
  return homePath(target);
}

export function currentLang(pathname: string): Lang {
  const basePath = base === "/" ? "" : base.replace(/\/$/, "");
  let path = pathname;
  if (basePath && path.startsWith(basePath)) {
    path = path.slice(basePath.length) || "/";
  }
  return path === "/en" || path.startsWith("/en/") ? "en" : "fr";
}
