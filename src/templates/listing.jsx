import React from "react"
import { graphql } from "gatsby"
import { Rss } from "lucide-react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import { CategoryNav, ListingBody } from "../components/Listing"
import { t } from "../i18n/dictionary"
import { getIndexPath } from "../utils/content"

export default function ListingTemplate({ data, pageContext }) {
  const { lang, type } = pageContext
  const d = t(lang)
  const items = data.allMdx.nodes

  return (
    <Layout pageContext={pageContext}>
      <header className="page-head wrap">
        <h1 className="page-head__title">{d.sections[type]}</h1>
        {d.leads[type] ? <p className="page-head__lead">{d.leads[type]}</p> : null}
        <p className="page-head__meta">
          <span>{d.itemsCount(items.length)}</span>
          {type !== "portfolio" ? (
            <a href={`${getIndexPath(lang, type)}/rss.xml`} className="section__more inline-flex items-center gap-1">
              <Rss className="size-3.5" aria-hidden="true" /> {d.rss}
            </a>
          ) : null}
        </p>
      </header>
      <section className="listing wrap">
        <CategoryNav lang={lang} type={type} items={items} />
        <ListingBody lang={lang} type={type} items={items} />
      </section>
    </Layout>
  )
}

export const Head = ({ pageContext }) => {
  const d = t(pageContext.lang)
  return (
    <Seo
      title={d.sections[pageContext.type]}
      description={d.leads[pageContext.type]}
      lang={pageContext.lang}
      path={pageContext.currentPath}
      type="page"
      languageLinks={pageContext.languageLinks}
    />
  )
}

export const query = graphql`
  query ListingTemplate($lang: String!, $type: String!) {
    allMdx(
      filter: { frontmatter: { type: { eq: $type }, lang: { eq: $lang }, draft: { ne: true } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        id
        frontmatter {
          ...CardFrontmatter
          displayDate: date(formatString: "D MMMM YYYY", locale: $lang)
          isoDate: date(formatString: "YYYY-MM-DD")
        }
      }
    }
  }
`
