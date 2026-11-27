import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import ContentCard from "../components/ContentCard"
import { dictionary, filterPublished, sortByDateDesc } from "../utils/content"

export default function CategoryTemplate({ data, pageContext }) {
  const { lang, type, category } = pageContext
  const d = dictionary[lang] || dictionary.ru
  const items = sortByDateDesc(
    filterPublished(data.allMdx.nodes).filter(
      (node) => node.frontmatter.type === type && node.frontmatter.lang === lang && node.frontmatter.category === category
    )
  )
  const label = items[0]?.frontmatter.categoryLabel || category

  return (
    <Layout pageContext={pageContext}>
      <main className="listing_page">
        <header className="listing_header">
          <p className="section_kicker">{d.category}</p>
          <h1>{label}</h1>
          <p>
            <Link to={`/${lang}/${type}/`}>{d[type] || type}</Link> / {items.length} items sorted by publication date.
          </p>
        </header>

        {items.length ? (
          <div className="listing_grid">
            {items.map((item) => (
              <ContentCard key={item.id} item={item} variant={type} />
            ))}
          </div>
        ) : (
          <p className="empty_state">{d.empty}</p>
        )}
      </main>
    </Layout>
  )
}

export const Head = ({ pageContext }) => {
  const d = dictionary[pageContext.lang] || dictionary.ru
  return (
    <Seo
      title={`${d.category}: ${pageContext.category}`}
      description={`${d[pageContext.type] || pageContext.type} category ${pageContext.category}`}
      lang={pageContext.lang}
      path={pageContext.currentPath}
      type="page"
      languageLinks={pageContext.languageLinks}
    />
  )
}

export const query = graphql`
  query CategoryTemplate {
    allMdx(sort: { frontmatter: { date: DESC } }) {
      nodes {
        id
        frontmatter {
          type
          lang
          slug
          title
          description
          excerpt
          date
          category
          categoryLabel
          draft
          coverAlt
          cover {
            childImageSharp {
              gatsbyImageData(width: 900, height: 620, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
            }
          }
        }
      }
    }
  }
`
