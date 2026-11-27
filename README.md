# Vivasart Gatsby Starter

Working Gatsby starter for a multilingual portfolio/blog/lab website where content lives in local MDX files.

## Run

```bash
npm i
npm run dev
```

No `package-lock.json` is included. `.npmrc` also disables package-lock generation.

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
- latest widgets on the homepage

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
src/templates/home.jsx          # homepage, intentionally mostly single-file
src/templates/page.jsx          # generic landing page
src/templates/portfolio.jsx     # portfolio detail
src/templates/post.jsx          # blog/lab detail
src/templates/listing.jsx       # index pages
src/templates/category.jsx      # category pages
src/components/Seo.jsx          # SEO + hreflang + JSON-LD
src/styles/app.css              # Tailwind v4 + semantic classes
```
