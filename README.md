# Camille Guérout — portfolio

Bilingual architecture and structural-engineering portfolio, migrated from the Wix site to a static Astro site for GitHub Pages.

French is the default language at `/`. English lives under `/en/`.

## Local development

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Add a project

1. Create `src/content/projects/<slug>.md`.
2. Put the images in `src/assets/projects/<slug>/` (`thumb`, `hero`, `gallery-01`, …).
3. Copy the frontmatter of an existing project and update:
   - `order`, `slug`, titles, card labels
   - `fr` and `en` spec lines and body paragraphs
   - gallery titles and captions
4. Image paths in the Markdown file are relative to that file, for example `../../assets/projects/laayoune/hero.jpg`.

The spec is the text column next to the main picture, one line per entry:

```yaml
fr:
  spec: &spec
  - '**Campus universitaire** (enseignement, recherche, logement)'
  - '**2016**'
  - ''
  - '**Mission :**'
  - '- Modélisation 3D'
  body: []
en:
  spec: *spec
  body: []
```

`**text**` is bold, `''` is a blank line, and a line starting with `- ` is a bullet. `*spec` reuses the French lines for the English page; replace it with its own list to translate it.

The main picture is cropped to a 610 × 410 frame, like on Wix. Keep the subject near the centre.

The homepage order follows the `order` field.

## Update translations or the CV

- Project text: edit the `fr` and `en` sections in `src/content/projects/<slug>.md`.
- About: `src/content/pages/about.md`
- CV: `src/content/pages/cv.md`
- Interface labels (navigation, buttons, contact caption): `src/i18n/ui.ts`

The current English project pages keep the French source text, matching the Wix site. Titles that were already translated on Wix are stored in `title.en`.

## Contact

The contact page shows a short caption and the LinkedIn link. Edit the caption in `src/i18n/ui.ts` and the URL in `src/config/site.ts`.

The site uses `https://www.linkedin.com/in/camilleguerout`. The older Wix contact page also linked to `https://ca.linkedin.com/in/camille-guérout-a3428b4a`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds with `withastro/action` and publishes with `actions/deploy-pages`.

1. Push this repository to GitHub.
2. In the repository settings, set Pages source to **GitHub Actions**.
3. Push to `main`, or run the workflow manually.

### Project site (`username.github.io/repo`)

No extra file is required. The GitHub Actions build sets `GITHUB_PAGES=true`, and `astro.config.mjs` uses `/<repo>` as the base path.

### Custom domain

The site is served from `www.camilleguerout.com`, set in `public/CNAME` and in the repository's Pages settings. Keep both in sync. The DNS records are managed in Wix.

To use another domain:

1. Create `public/CNAME` containing only the domain, for example `www.example.com`.
2. Point the domain DNS to GitHub Pages.
3. Rebuild. When `public/CNAME` is present, the site is built for the domain root (`base: "/"`).

`CNAME.example` at the repository root shows the expected format. Copy it to `public/CNAME` only when the real domain is ready.

## Old Wix URLs

The previous Wix paths redirect to the new slugs, for example `/campus-universitaire-canopee-metall` → `/projets/laayoune`.
