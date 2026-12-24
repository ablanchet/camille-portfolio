// @ts-check
import { defineConfig } from "astro/config";
import fs from "node:fs";

const cnamePath = new URL("./public/CNAME", import.meta.url);
const customDomain = fs.existsSync(cnamePath)
  ? fs.readFileSync(cnamePath, "utf8").trim()
  : "";

const repository = process.env.GITHUB_REPOSITORY ?? "";
const [owner, repo] = repository.split("/");
const pagesBuild = process.env.GITHUB_PAGES === "true";

const site = customDomain
  ? `https://${customDomain}`
  : process.env.SITE_URL ||
    (owner && repo ? `https://${owner}.github.io` : "http://localhost:4321");

// Custom domain and local/dev use the site root.
// A GitHub Pages project site without a custom domain is served from /<repo>/.
const base = customDomain || !pagesBuild || !repo ? "/" : `/${repo}`;

const wixRedirects = {
  "/campus-universitaire-canopee-metall": "/projets/laayoune",
  "/clip-n-clim-module-intelligent": "/projets/clip-n-clim",
  "/copy-of-d-school-project-abris-en-b": "/projets/chsf",
  "/nanterre-canopee-photovoltaique": "/projets/nanterre",
  "/edf-bas-carbone-aqueduc-solaire": "/projets/edf-bas-carbone",
  "/copy-of-gymnase-danton": "/projets/arbonis",
  "/peanut-gridshell-elastique": "/projets/peanut",
  "/bagnolet-complexe": "/projets/bel-est",
  "/design-thinking-abris-en-bois": "/projets/abri",
  "/copy-of-la-tuilerie-1": "/projets/danton",
  "/copy-of-la-tuilerie": "/projets/doucettes",
  "/copy-of-creche-des-doucettes": "/projets/paray",
  "/copy-of-gymnase-danton-1": "/projets/filature",
  "/copy-of-les-maisons-de-la-plumelier-3": "/projets/tuilerie",
  "/copy-of-les-maisons-de-la-plumelier-2": "/projets/ile-marante",
  "/copy-of-les-maisons-de-la-plumelier-1": "/projets/rotondes",
  "/copy-of-les-maisons-de-la-plumelier": "/projets/chateaudun",
  "/copy-of-centre-hospitalier-sud-fran": "/projets/la-plumeliere",
  "/silicon-saclay-developpement-urbain": "/projets/silicon-saclay",
  "/copy-of-gymnase-danton-2": "/projets/greffe",
  "/projets": "/",
};

const slash = (path) => (path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`);
const redirects = {};
for (const [from, to] of Object.entries(wixRedirects)) {
  redirects[slash(from)] = slash(to);
  // The English projects index is the locale root. Mapping "/en" with a trailing
  // slash would write a redirect over dist/en/index.html and hide the homepage.
  if (from === "/projets") continue;
  const enFrom = `/en${from}`;
  const enTo = to.startsWith("/projets/")
    ? to.replace("/projets/", "/en/projects/")
    : `/en${to}`;
  redirects[slash(enFrom)] = slash(enTo);
}

export default defineConfig({
  site,
  base,
  // GitHub Pages serves directory indexes; trailing slashes keep /en/ reachable.
  trailingSlash: "always",
  redirects,
  i18n: {
    defaultLocale: "fr",
    locales: ["fr", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  image: {
    // A few source drawings are very large; keep Sharp from rejecting them.
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});
