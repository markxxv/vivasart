/**
 * Routing helpers shared by gatsby-node (ESM import) and React components.
 * URL scheme (trailingSlash: "never"):
 *   /{lang}                    home (RU home is also served at "/")
 *   /{lang}/folio[/slug]       portfolio
 *   /{lang}/blog[/slug]        blog
 *   /{lang}/lab[/slug]         lab
 *   /{lang}/{blog|lab}/category/{slug}
 *   /{lang}/about, /{lang}/contact, /{lang}/404
 */
export const languages = ["ru", "en", "es"]
export const defaultLang = "ru"

/** content type → URL segment */
export const sectionSegments = {
  portfolio: "folio",
  blog: "blog",
  lab: "lab",
}

export const homePath = (lang) => `/${lang}`

export const getIndexPath = (lang, section) => `/${lang}/${sectionSegments[section] || section}`

export const getCategoryPath = (lang, section, category) => `${getIndexPath(lang, section)}/category/${category}`

export const getContentPath = (frontmatter) => {
  if (!frontmatter) return "/"
  const { type, lang, slug } = frontmatter

  if (type === "page") return slug ? `/${lang}/${slug}` : homePath(lang)
  if (sectionSegments[type]) return `${getIndexPath(lang, type)}/${slug}`

  return homePath(lang)
}

/** Prefix a relative link from data files ("about", "#services", "/ru/contact") with the language. */
export const localizePath = (lang, to = "") => {
  if (!to) return homePath(lang)
  if (/^(https?:|mailto:|tel:)/.test(to)) return to
  if (to.startsWith("#")) return `${homePath(lang)}${to}`
  if (to.startsWith("/")) return to
  return `/${lang}/${to}`
}

export const isExternal = (to = "") => /^(https?:|mailto:|tel:)/.test(to)

export const langFromPath = (pathname = "/") => {
  const first = pathname.split("/").filter(Boolean)[0]
  return languages.includes(first) ? first : defaultLang
}
