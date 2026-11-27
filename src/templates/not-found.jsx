import React from "react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import { t } from "../i18n/dictionary"
import NotFoundContent from "../components/NotFoundContent"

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
