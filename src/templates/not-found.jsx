import React from "react"
import { Link } from "gatsby"
import { ArrowRight } from "lucide-react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import { t } from "../i18n/dictionary"
import { homePath } from "../utils/content"

export const NotFoundContent = ({ lang }) => {
  const d = t(lang).notFound
  return (
    <section className="not-found">
      <span className="watermark" aria-hidden="true">
        404
      </span>
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">{d.title}</h1>
      <p className="not-found__text">{d.text}</p>
      <Link to={homePath(lang)} className="btn">
        {d.home} <ArrowRight className="btn__icon" aria-hidden="true" />
      </Link>
    </section>
  )
}

/** /ru/404, /en/404, /es/404 — создаются в gatsby-node. */
export default function NotFoundTemplate({ pageContext }) {
  return (
    <Layout pageContext={pageContext}>
      <NotFoundContent lang={pageContext.lang} />
    </Layout>
  )
}

export const Head = ({ pageContext }) => (
  <Seo title={t(pageContext.lang).notFound.title} lang={pageContext.lang} path={pageContext.currentPath} noindex />
)
