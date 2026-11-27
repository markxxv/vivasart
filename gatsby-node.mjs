import fs from "node:fs"
import path from "node:path"
import yaml from "js-yaml"
import {
  languages,
  defaultLang,
  homePath,
  getIndexPath,
  getCategoryPath,
  getContentPath,
} from "./src/utils/routes.mjs"

const sections = ["portfolio", "blog", "lab"]
/** Типы, у которых есть настоящие переводы (hreflang/sitemap alternates). Посты блога/лабы — на одном языке. */
const translatedTypes = ["page", "portfolio"]

/* ---------- Данные из content/data/*.{lang}.yml ---------- */
const dataDir = path.resolve("content/data")
const readData = (name, lang) => {
  const file = path.join(dataDir, `${name}.${lang}.yml`)
  const fallback = path.join(dataDir, `${name}.${defaultLang}.yml`)
  const target = fs.existsSync(file) ? file : fs.existsSync(fallback) ? fallback : null
  return target ? yaml.load(fs.readFileSync(target, "utf8")) || {} : {}
}
/** translationKey страницы → yml-файл с данными для неё */
const pageDataFiles = { home: "home", about: "about", contacts: "contact" }

/* ---------- Языковые ссылки ---------- */
const languageLinksFor = (node, allNodes, currentPath) => {
  const { type, translationKey, lang: nodeLang } = node.frontmatter
  return languages.map((lang) => {
    let to = type === "page" ? homePath(lang) : getIndexPath(lang, type)
    let translated = false
    if (translatedTypes.includes(type)) {
      const match = allNodes.find(
        (c) => c.frontmatter.type === type && c.frontmatter.translationKey === translationKey && c.frontmatter.lang === lang
      )
      if (match) {
        to = getContentPath(match.frontmatter)
        translated = true
      }
    }
    if (nodeLang === lang) {
      to = currentPath
      translated = true
    }
    return { lang, path: to, isCurrent: nodeLang === lang, translated }
  })
}

const staticLanguageLinks = (currentLang, buildPath) =>
  languages.map((lang) => ({ lang, path: buildPath(lang), isCurrent: currentLang === lang, translated: true }))

/* ---------- Schema ---------- */
export const createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type Mdx implements Node {
      frontmatter: MdxFrontmatter
    }

    type MdxFrontmatter {
      type: String
      lang: String
      translationKey: String
      slug: String
      title: String
      seoTitle: String
      heroTitle: String
      description: String
      excerpt: String
      date: Date @dateformat
      year: String
      category: String
      categoryLabel: String
      featured: Boolean
      draft: Boolean
      cover: File @fileByRelativePath
      coverAlt: String
      blocks: [PortfolioBlock]
    }

    type PortfolioBlock {
      type: String
      eyebrow: String
      title: String
      body: String
      caption: String
      alt: String
      author: String
      imagePosition: String
      image: File @fileByRelativePath
    }
  `)
}

const withContent = (template, node) => `${template}?__contentFilePath=${node.internal.contentFilePath}`

export const createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  const result = await graphql(`
    query ContentNodesForPages {
      allMdx(filter: { frontmatter: { draft: { ne: true } } }) {
        nodes {
          id
          internal { contentFilePath }
          frontmatter { type lang translationKey slug category categoryLabel }
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild("Error loading MDX content", result.errors)
    return
  }

  const nodes = result.data.allMdx.nodes
  const tpl = (name) => path.resolve(`./src/templates/${name}.jsx`)
  const siteData = Object.fromEntries(languages.map((lang) => [lang, readData("site", lang)]))

  nodes.forEach((node) => {
    const { type, lang, slug, translationKey } = node.frontmatter
    if (!languages.includes(lang)) {
      reporter.warn(`Skipping ${node.internal.contentFilePath}: unknown lang "${lang}"`)
      return
    }
    const currentPath = getContentPath(node.frontmatter)
    const isHome = type === "page" && !slug
    const dataName = type === "page" ? pageDataFiles[translationKey] : null

    const context = {
      id: node.id,
      lang,
      type,
      section: isHome ? "home" : type === "page" ? translationKey : type,
      translationKey: translationKey || null,
      currentPath,
      hasTranslations: translatedTypes.includes(type),
      languageLinks: languageLinksFor(node, nodes, currentPath),
      site: siteData[lang],
      data: dataName ? readData(dataName, lang) : null,
    }

    let template = null
    if (isHome) template = tpl("home")
    else if (type === "page") template = tpl("page")
    else if (type === "portfolio") template = tpl("portfolio")
    else if (type === "blog" || type === "lab") template = tpl("post")
    if (!template) return

    createPage({ path: currentPath, component: withContent(template, node), context })

    // RU-главная дополнительно доступна по "/"
    if (isHome && lang === defaultLang) {
      createPage({
        path: `/`,
        component: withContent(template, node),
        // canonical и hreflang у "/" указывают на /ru (см. Seo), в sitemap "/" не попадает
        context: { ...context, currentPath: `/`, canonicalPath: homePath(defaultLang) },
      })
    }
  })

  /* Списки разделов: /{lang}/folio, /{lang}/blog, /{lang}/lab */
  languages.forEach((lang) => {
    sections.forEach((section) => {
      const currentPath = getIndexPath(lang, section)
      createPage({
        path: currentPath,
        component: tpl("listing"),
        context: {
          lang,
          type: section,
          section,
          currentPath,
          hasTranslations: true,
          languageLinks: staticLanguageLinks(lang, (l) => getIndexPath(l, section)),
          site: siteData[lang],
        },
      })
    })

    /* 404 на каждом языке: /ru/404, /en/404, /es/404 (+ src/pages/404.jsx для "/404") */
    createPage({
      path: `/${lang}/404`,
      component: tpl("not-found"),
      context: {
        lang,
        type: "404",
        section: "404",
        currentPath: `/${lang}/404`,
        languageLinks: staticLanguageLinks(lang, (l) => `/${l}/404`),
        site: siteData[lang],
      },
    })
  })

  /* Категории — только для языков, где есть материалы этой категории */
  const categories = new Map()
  nodes
    .filter((n) => ["blog", "lab"].includes(n.frontmatter.type) && n.frontmatter.category)
    .forEach((n) => {
      const { type, lang, category, categoryLabel } = n.frontmatter
      categories.set(`${lang}:${type}:${category}`, { lang, type, category, label: categoryLabel || category })
    })

  categories.forEach(({ lang, type, category, label }) => {
    const currentPath = getCategoryPath(lang, type, category)
    createPage({
      path: currentPath,
      component: tpl("category"),
      context: {
        lang,
        type,
        section: type,
        category,
        categoryLabel: label,
        currentPath,
        hasTranslations: false,
        // посты на одном языке: ссылки ведут на раздел других языков
        languageLinks: languages.map((l) => ({
          lang: l,
          path: l === lang ? currentPath : getIndexPath(l, type),
          isCurrent: l === lang,
          translated: l === lang,
        })),
        site: siteData[lang],
      },
    })
  })
}

/* Глобальная 404 (/404, /404.html, dev-404): добавляем данные сайта, чтобы футер и боковые ссылки не были пустыми. */
export const onCreatePage = ({ page, actions }) => {
  if (!/^\/(404|404\.html|dev-404-page)\/?$/.test(page.path)) return
  if (page.context?.site) return
  actions.deletePage(page)
  actions.createPage({
    ...page,
    context: { ...page.context, lang: defaultLang, section: "404", site: readData("site", defaultLang),
      sites: Object.fromEntries(languages.map((l) => [l, readData("site", l)])),
    },
  })
}
