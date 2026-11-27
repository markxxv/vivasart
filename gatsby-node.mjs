import path from "node:path"

const defaultLang = "ru"
const languages = ["ru", "en", "es"]
const labels = {
  ru: { name: "RU", home: "Главная", portfolio: "Работы", blog: "Блог", lab: "Лаборатория" },
  en: { name: "EN", home: "Home", portfolio: "Portfolio", blog: "Blog", lab: "Lab" },
  es: { name: "ES", home: "Inicio", portfolio: "Portfolio", blog: "Blog", lab: "Laboratorio" },
}

const sectionIndexPath = (lang, section) => {
  if (section === "home" || section === "page") return `/${lang}/`
  return `/${lang}/${section}/`
}

const nodePath = (node) => {
  const { type, lang, slug } = node.frontmatter

  if (type === "page") {
    return slug ? `/${lang}/${slug}/` : `/${lang}/`
  }

  if (type === "portfolio") {
    return `/${lang}/portfolio/${slug}/`
  }

  if (type === "blog" || type === "lab") {
    return `/${lang}/${type}/${slug}/`
  }

  return `/${lang}/`
}

const buildLanguageLinks = ({ node, allNodes, currentPath, fallbackSection }) => {
  const { type, translationKey } = node.frontmatter

  return languages.map((lang) => {
    let path = sectionIndexPath(lang, fallbackSection)

    if (type === "page" || type === "portfolio") {
      const translated = allNodes.find(
        (candidate) =>
          candidate.frontmatter.type === type &&
          candidate.frontmatter.translationKey === translationKey &&
          candidate.frontmatter.lang === lang
      )
      if (translated) path = nodePath(translated)
    }

    if (node.frontmatter.lang === lang) {
      path = currentPath
    }

    return {
      lang,
      label: labels[lang].name,
      path,
      isCurrent: node.frontmatter.lang === lang,
    }
  })
}

const buildStaticLanguageLinks = ({ lang: currentLang, section, category = null }) => {
  return languages.map((lang) => {
    let linkPath = sectionIndexPath(lang, section)
    if (category) linkPath = `/${lang}/${section}/category/${category}/`

    return {
      lang,
      label: labels[lang].name,
      path: linkPath,
      isCurrent: currentLang === lang,
    }
  })
}


export const createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions

  createTypes(`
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

const componentWithContent = (template, node) =>
  `${path.resolve(template)}?__contentFilePath=${node.internal.contentFilePath}`

export const createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  const result = await graphql(`
    query ContentNodesForPages {
      allMdx {
        nodes {
          id
          internal {
            contentFilePath
          }
          frontmatter {
            type
            lang
            translationKey
            slug
            title
            description
            date
            category
            categoryLabel
            featured
            draft
          }
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild("Error loading MDX content", result.errors)
    return
  }

  const nodes = result.data.allMdx.nodes.filter((node) => !node.frontmatter.draft)
  const pageTemplate = path.resolve(`./src/templates/page.jsx`)
  const homeTemplate = path.resolve(`./src/templates/home.jsx`)
  const portfolioTemplate = path.resolve(`./src/templates/portfolio.jsx`)
  const postTemplate = path.resolve(`./src/templates/post.jsx`)
  const listingTemplate = path.resolve(`./src/templates/listing.jsx`)
  const categoryTemplate = path.resolve(`./src/templates/category.jsx`)

  nodes.forEach((node) => {
    const { type, lang, slug } = node.frontmatter
    const currentPath = nodePath(node)
    const section = type === "page" ? (slug ? "page" : "home") : type
    const fallbackSection = type === "page" ? "page" : type
    const languageLinks = buildLanguageLinks({ node, allNodes: nodes, currentPath, fallbackSection })

    const sharedContext = {
      id: node.id,
      lang,
      type,
      section,
      currentPath,
      languageLinks,
      labels: labels[lang],
    }

    if (type === "page") {
      createPage({
        path: currentPath,
        component: componentWithContent(slug ? pageTemplate : homeTemplate, node),
        context: sharedContext,
      })

      if (!slug && lang === defaultLang) {
        createPage({
          path: `/`,
          component: componentWithContent(homeTemplate, node),
          context: {
            ...sharedContext,
            currentPath: `/`,
            languageLinks: buildLanguageLinks({ node, allNodes: nodes, currentPath: `/`, fallbackSection }),
          },
        })
      }
    }

    if (type === "portfolio") {
      createPage({
        path: currentPath,
        component: componentWithContent(portfolioTemplate, node),
        context: sharedContext,
      })
    }

    if (type === "blog" || type === "lab") {
      createPage({
        path: currentPath,
        component: componentWithContent(postTemplate, node),
        context: sharedContext,
      })
    }
  })

  languages.forEach((lang) => {
    ;["portfolio", "blog", "lab"].forEach((section) => {
      createPage({
        path: sectionIndexPath(lang, section),
        component: listingTemplate,
        context: {
          lang,
          type: section,
          section,
          currentPath: sectionIndexPath(lang, section),
          languageLinks: buildStaticLanguageLinks({ lang, section }),
          labels: labels[lang],
        },
      })
    })
  })

  const categoryPairs = new Set()
  nodes
    .filter((node) => ["blog", "lab"].includes(node.frontmatter.type) && node.frontmatter.category)
    .forEach((node) => categoryPairs.add(`${node.frontmatter.type}:${node.frontmatter.category}`))

  categoryPairs.forEach((pair) => {
    const [section, category] = pair.split(":")

    languages.forEach((lang) => {
      createPage({
        path: `/${lang}/${section}/category/${category}/`,
        component: categoryTemplate,
        context: {
          lang,
          type: section,
          section,
          category,
          currentPath: `/${lang}/${section}/category/${category}/`,
          languageLinks: buildStaticLanguageLinks({ lang, section, category }),
          labels: labels[lang],
        },
      })
    })
  })
}
