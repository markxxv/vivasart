import React from "react"
import { graphql, Link } from "gatsby"
import { ChevronRight } from "lucide-react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import { CategoryNav, ListingBody } from "../components/Listing"
import { t } from "../i18n/dictionary"
import { getIndexPath } from "../utils/content"

export default function CategoryTemplate({ data, pageContext }) {
  const { lang, type, category, categoryLabel } = pageContext
  const d = t(lang)
  const items = data.items.nodes

  return (
    <Layout pageContext={pageContext}>
      <header className="page-head wrap">
        <nav className="breadcrumbs" aria-label={d.breadcrumbs}>
          <Link to={getIndexPath(lang, type)} className="breadcrumbs__link">
            {d.sections[type]}
          </Link>
          <ChevronRight className="breadcrumbs__sep" aria-hidden="true" />
          <span className="breadcrumbs__current">{d.category}</span>
        </nav>
        <h1 className="page-head__title">{categoryLabel || category}</h1>
        <p className="page-head__meta">{d.itemsCount(items.length)}</p>
      </header>
      <section className="listing wrap">
        <CategoryNav lang={lang} type={type} items={data.all.nodes} current={category} />
        <ListingBody lang={lang} type={type} items={items} />
      </section>
    </Layout>
  )
}

export const Head = ({ pageContext }) => {
  const d = t(pageContext.lang)
  const label = pageContext.categoryLabel || pageContext.category
  return (
    <Seo
      title={`${label} — ${d.sections[pageContext.type]}`}
      description={`${d.category}: ${label}. ${d.leads[pageContext.type] || ""}`}
      lang={pageContext.lang}
      path={pageContext.currentPath}
      type="page"
      languageLinks={pageContext.languageLinks}
      breadcrumbs={[
        { name: d.sections[pageContext.type], path: getIndexPath(pageContext.lang, pageContext.type) },
        { name: label, path: pageContext.currentPath },
      ]}
    />
  )
}

export const query = graphql`
  query CategoryTemplate($lang: String!, $type: String!, $category: String!) {
    items: allMdx(
      filter: {
        frontmatter: { type: { eq: $type }, lang: { eq: $lang }, category: { eq: $category }, draft: { ne: true } }
      }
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
    all: allMdx(filter: { frontmatter: { type: { eq: $type }, lang: { eq: $lang }, draft: { ne: true } } }) {
      nodes {
        frontmatter {
          category
          categoryLabel
        }
      }
    }
  }
`
