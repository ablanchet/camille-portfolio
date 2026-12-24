import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const slugs = [
  "laayoune",
  "clip-n-clim",
  "chsf",
  "nanterre",
  "edf-bas-carbone",
  "arbonis",
  "peanut",
  "bel-est",
  "abri",
  "danton",
  "doucettes",
  "paray",
  "filature",
  "tuilerie",
  "ile-marante",
  "rotondes",
  "chateaudun",
  "la-plumeliere",
  "silicon-saclay",
  "greffe",
];

const routes = [
  "index.html",
  "a-propos/index.html",
  "cv/index.html",
  "contact/index.html",
  "en/index.html",
  "en/about/index.html",
  "en/cv/index.html",
  "en/contact/index.html",
  ...slugs.map((slug) => `projets/${slug}/index.html`),
  ...slugs.map((slug) => `en/projects/${slug}/index.html`),
];

const missing = routes.filter((route) => !fs.existsSync(path.join(dist, route)));
if (missing.length) {
  console.error("Missing routes:\n" + missing.join("\n"));
  process.exit(1);
}

const stubs = routes.filter((route) => {
  const html = fs.readFileSync(path.join(dist, route), "utf8");
  return html.includes("Redirecting to:") || html.length < 800;
});
if (stubs.length) {
  console.error("Primary routes rendered as redirect stubs:\n" + stubs.join("\n"));
  process.exit(1);
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}
walk(dist);

const broken = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!ref || ref.startsWith("http") || ref.startsWith("mailto:") || ref.startsWith("tel:") || ref.startsWith("#") || ref.startsWith("data:")) {
      continue;
    }
    const clean = ref.split("#")[0].split("?")[0];
    if (!clean.startsWith("/")) continue;
    const target = path.join(dist, clean);
    const candidates = [target, `${target}.html`, path.join(target, "index.html")];
    if (!candidates.some((candidate) => fs.existsSync(candidate))) {
      broken.push(`${path.relative(dist, file)} -> ${ref}`);
    }
  }
}

if (broken.length) {
  console.error("Broken local links or assets:\n" + broken.slice(0, 40).join("\n"));
  process.exit(1);
}

console.log(`OK ${routes.length} primary routes, ${htmlFiles.length} HTML files, no broken local refs`);
