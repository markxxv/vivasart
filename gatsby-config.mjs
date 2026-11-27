import rehypePrettyCode from "rehype-pretty-code"
import { languages, getIndexPath, getContentPath } from "./src/utils/routes.mjs"

const siteUrl = "https://vivasart.com"

/* ---------- RSS: блог и лаборатория на каждом языке ---------- */
const feedTitles = {
  ru: { blog: "Vivasart — Блог", lab: "Vivasart — Лаборатория" },
  en: { blog: "Vivasart — Blog", lab: "Vivasart — Lab" },
  es: { blog: "Vivasart — Blog", lab: "Vivasart — Laboratorio" },
}

const feeds = languages.flatMap((lang) =>
  ["blog", "lab"].map((type) => ({
    output: `${getIndexPath(lang, type)}/rss.xml`,
    title: feedTitles[lang][type],
    language: lang,
    match: `^${getIndexPath(lang, type)}(/|$)`,
    query: `
      {
        allMdx(
          filter: { frontmatter: { type: { eq: "${type}" }, lang: { eq: "${lang}" }, draft: { ne: true } } }
          sort: { frontmatter: { date: DESC } }
          limit: 50
        ) {
          nodes {
            id
            excerpt(pruneLength: 280)
            frontmatter { type lang slug title description excerpt date categoryLabel }
          }
        }
      }
    `,
    serialize: ({ query: { site, allMdx } }) =>
      allMdx.nodes.map((node) => {
        const url = `${site.siteMetadata.siteUrl}${getContentPath(node.frontmatter)}`
        return {
          title: node.frontmatter.title,
          description: node.frontmatter.description || node.frontmatter.excerpt || node.excerpt,
          date: node.frontmatter.date,
          url,
          guid: url,
          categories: node.frontmatter.categoryLabel ? [node.frontmatter.categoryLabel] : [],
        }
      }),
  }))
)

const config = {
  siteMetadata: {
    title: "Vivasart",
    titleTemplate: "%s · Vivasart",
    description: "Web designer and full-stack developer in Spain and Sweden.",
    siteUrl,
    author: "Mark Vi",
    defaultLang: "ru",
    languages,
  },
  trailingSlash: "never",
  plugins: [
    `gatsby-plugin-postcss`,
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: { name: `content`, path: `${process.cwd()}/content`, ignore: [`**/data/**`] },
    },
    {
      resolve: `gatsby-plugin-mdx`,
      options: {
        extensions: [`.mdx`, `.md`],
        mdxOptions: {
          rehypePlugins: [[rehypePrettyCode, { theme: "github-dark-dimmed", keepBackground: false }]],
        },
      },
    },
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        excludes: [`/404`, `/404.html`, `/dev-404-page`, `/*/404`],
        query: `
          {
            site { siteMetadata { siteUrl } }
            allSitePage { nodes { path pageContext } }
          }
        `,
        resolveSiteUrl: () => siteUrl,
        // "/" — дубль /ru (canonical → /ru), поэтому в sitemap его нет
        resolvePages: ({ allSitePage }) => allSitePage.nodes.filter((n) => n.path !== "/"),
        serialize: ({ path, pageContext }) => {
          const ctx = pageContext || {}
          const entry = { url: path, changefreq: "weekly", priority: /^\/(ru|en|es)$/.test(path) ? 1 : 0.7 }
          if (ctx.hasTranslations && Array.isArray(ctx.languageLinks)) {
            const links = ctx.languageLinks
              .filter((l) => l.translated)
              .map((l) => ({ lang: l.lang, url: `${siteUrl}${l.path}` }))
            if (links.length > 1) entry.links = [...links, { lang: "x-default", url: `${siteUrl}/` }]
          }
          return entry
        },
      },
    },
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site { siteMetadata { title description siteUrl site_url: siteUrl } }
          }
        `,
        feeds,
      },
    },
  ],
}

export default config
