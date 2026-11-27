# Vivasart Gatsby Starter

Working Gatsby starter for a multilingual portfolio/blog/lab website where content lives in local MDX files.

## Run

```bash
nvm use        # Node 22 LTS (.nvmrc); any Node >= 20.11 works
npm i
npm run dev
```

No `package-lock.json` is included. `.npmrc` also disables package-lock generation.

After pulling dependency changes, reinstall from scratch: `rm -rf node_modules .cache public && npm i`.

### Dependency overrides (package.json → `overrides`)

- `sharp` → one modern version (0.35.x) for gatsby-plugin-sharp, gatsby-transformer-sharp and gatsby-sharp. Gatsby 5 ships sharp 0.32, whose libvips build crashes on macOS during `IMAGE_PROCESSING` (`malloc: Heap corruption detected … Incorrect guard value`). It also had libvips CVEs. Newer sharp uses prebuilt `@img/*` binaries, so no install scripts are needed.
- `react-server-dom-webpack` → uses the project's React (removes the `npm warn ERESOLVE overriding peer dependency` noise from gatsby's experimental dependency).
- `node-fetch@2` → `whatwg-url@14` (node-fetch only uses it as a fallback for the native `URL`; the old v5 required the deprecated `punycode` core module).
- `lodash` → patched 4.18.

### Console noise

- `.npmrc` sets `node-options=--disable-warning=DEP0040`. This silences only the `punycode` deprecation from `@parcel/reporter-dev-server@2.8.3`, which is pinned inside gatsby (used for compiling `gatsby-*.mjs`). Gatsby re-prints that worker stderr as ` ERROR  UNKNOWN`. It works for `npm run …`/`npx`. If you call `./node_modules/.bin/gatsby` directly, the harmless warning is back.
- `npm audit` still reports issues in gatsby 5's own build-time toolchain (webpack, parcel, eslint 7, lodash/tmp/uuid in sub-dependencies). They do not ship to the static site. `npm audit fix --force` would downgrade gatsby packages to v2, so don't run it.

## What is included

- Gatsby 5
- React 18
- Tailwind CSS v4 through `src/styles/app.css`
- semantic CSS classes with `@apply`
- `gatsby-plugin-image`, Sharp and AVIF/WebP image formats
- MDX content from `/content`
- portfolio projects with translations and builder blocks
- blog posts with language-specific content and categories
- lab posts with MDX code blocks powered by `rehype-pretty-code`
- language switcher with real translation links when available
- fallback language links for non-translated blog/lab posts
- SEO component with canonical, hreflang, Open Graph, Twitter Card and JSON-LD
- index pages for portfolio, blog and lab
- category pages for blog and lab
- homepage like vivasart.com: hero, intro, services, portfolio (4 large + thumbs), skills, clients, pricing, latest blog and lab
- design-system tokens + BEM components (`design-system/index.html` → `src/styles/app.css`), touch-safe hover (`hover-fine`)
- Inter (`@fontsource-variable/inter`), icons from `lucide-react`
- central UI dictionary `src/i18n/dictionary.js` (ru / en / es)
- sitemap with hreflang alternates, `robots.txt`, RSS per language for blog and lab (`/{lang}/blog/rss.xml`, `/{lang}/lab/rss.xml`)
- about page with CV timeline, contacts page with country cards and a working form
- 404 per language (`/{lang}/404` + Netlify `_redirects`)

## URLs

`trailingSlash: "never"`. Russian also lives under `/ru` (`/` is a copy of `/ru` with canonical → `/ru`).

```txt
/{lang}                      home
/{lang}/about                about (CV)
/{lang}/contact              contacts + form
/{lang}/folio[/slug]         portfolio
/{lang}/blog[/slug]          blog, /{lang}/blog/category/{category}
/{lang}/lab[/slug]           lab,  /{lang}/lab/category/{category}
```

## Contact form

- Netlify hosting: works out of the box (Netlify Forms, `data-netlify` + honeypot `bot-field`). Enable form detection in Netlify → Forms.
- Other hosting: set `GATSBY_FORM_ENDPOINT` (e.g. `https://formspree.io/f/xxxxxxx`) at build time — the form posts there as JSON-accepting FormData.

## Static data

UI-free content blocks live in YAML (one file per language, `ru` is the fallback):

```txt
content/data/site.{lang}.yml     # e-mail, phone, 4 service links (header/footer)
content/data/home.{lang}.yml     # hero, intro, services, skills, clients, pricing
content/data/about.{lang}.yml    # CV timeline
content/data/contact.{lang}.yml  # country cards (current: true → «now here» badge)
```

## Content structure

```txt
content/
  pages/
  portfolio/
  blog/
  lab/
```

### Landing pages

Landing pages are translated. Use the same `translationKey` across languages.

```yaml
type: page
lang: ru
translationKey: about
slug: about
title: О проекте
```

### Portfolio

Portfolio projects are translated and support builder blocks in frontmatter.

```yaml
type: portfolio
lang: ru
translationKey: brand-system
slug: brand-system
blocks:
  - type: text
    title: Задача
    body: Text
  - type: image
    image: ./image-01.jpg
```

### Blog and Lab

Blog and Lab materials are not translated automatically. Each file has one `lang`.

```yaml
type: lab
lang: en
category: mdx
categoryLabel: MDX
```

## Main files

```txt
gatsby-node.mjs                 # routes, indexes, categories, i18n links
src/templates/home.jsx          # homepage
src/templates/page.jsx          # generic landing page
src/templates/portfolio.jsx     # portfolio detail
src/templates/post.jsx          # blog/lab detail
src/templates/listing.jsx       # index pages
src/templates/category.jsx      # category pages
src/templates/not-found.jsx     # per-language 404
src/utils/routes.mjs            # URL helpers shared by gatsby-node, gatsby-config and components
src/i18n/dictionary.js          # UI strings
src/components/ContactForm.jsx  # Netlify Forms / Formspree
src/components/Seo.jsx          # SEO + hreflang + JSON-LD
src/styles/app.css              # Tailwind v4 + semantic classes
```
