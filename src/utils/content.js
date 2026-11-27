export const languages = ["ru", "en", "es"]
export const defaultLang = "ru"

export const dictionary = {
  ru: {
    latestPortfolio: "Последние работы",
    latestBlog: "Последние записи",
    latestLab: "Лаборатория",
    viewAll: "Смотреть все",
    portfolio: "Работы",
    blog: "Блог",
    lab: "Лаборатория",
    category: "Категория",
    empty: "Пока нет материалов в этом разделе.",
  },
  en: {
    latestPortfolio: "Latest portfolio",
    latestBlog: "Latest posts",
    latestLab: "Lab notes",
    viewAll: "View all",
    portfolio: "Portfolio",
    blog: "Blog",
    lab: "Lab",
    category: "Category",
    empty: "No materials in this section yet.",
  },
  es: {
    latestPortfolio: "Últimos trabajos",
    latestBlog: "Últimos artículos",
    latestLab: "Laboratorio",
    viewAll: "Ver todo",
    portfolio: "Portfolio",
    blog: "Blog",
    lab: "Laboratorio",
    category: "Categoría",
    empty: "Todavía no hay materiales en esta sección.",
  },
}

export const getContentPath = (frontmatter) => {
  if (!frontmatter) return "/"
  const { type, lang, slug } = frontmatter

  if (type === "page") return slug ? `/${lang}/${slug}/` : `/${lang}/`
  if (type === "portfolio") return `/${lang}/portfolio/${slug}/`
  if (type === "blog" || type === "lab") return `/${lang}/${type}/${slug}/`

  return `/${lang}/`
}

export const getIndexPath = (lang, section) => `/${lang}/${section}/`

export const sortByDateDesc = (items = []) => {
  return [...items].sort((a, b) => new Date(b.frontmatter.date) - new Date(a.frontmatter.date))
}

export const filterPublished = (items = []) => items.filter((item) => !item.frontmatter.draft)
