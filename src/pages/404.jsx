import React, { useEffect, useState } from "react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import NotFoundContent from "../components/NotFoundContent"
import { t } from "../i18n/dictionary"
import { defaultLang, langFromPath, languages } from "../utils/content"

/**
 * Глобальная 404 (/404.html). Язык определяется по адресу после гидратации,
 * чтобы не было расхождения с HTML, собранным для RU.
 */
const contextFor = (lang, site) => ({
  lang,
  section: "404",
  currentPath: `/${lang}/404`,
  languageLinks: languages.map((l) => ({ lang: l, path: `/${l}`, isCurrent: l === lang })),
  site,
})

export default function NotFoundPage({ location, pageContext = {} }) {
  const [lang, setLang] = useState(defaultLang)
  useEffect(() => {
    setLang(langFromPath(location?.pathname))
  }, [location?.pathname])

  return (
    <Layout pageContext={contextFor(lang, pageContext.sites?.[lang] || pageContext.site || {})}>
      <NotFoundContent lang={lang} />
    </Layout>
  )
}

export const Head = () => <Seo title={t(defaultLang).notFound.title} lang={defaultLang} path="/404" noindex />
