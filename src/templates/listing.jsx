import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import ContentCard from "../components/ContentCard"
import { dictionary, filterPublished, sortByDateDesc } from "../utils/content"

export default function ListingTemplate({ data, pageContext }) {
  const { lang, type } = pageContext
  const d = dictionary[lang] || dictionary.ru
  const items = sortByDateDesc(
    filterPublished(data.allMdx.nodes).filter((node) => node.frontmatter.type === type && node.frontmatter.lang === lang)
  )
  const categories = Array.from(new Map(items.filter((item) => item.frontmatter.category).map((item) => [item.frontmatter.category, item.frontmatter.categoryLabel || item.frontmatter.category])).entries())
  const title = d[type] || type

  return (
    <Layout pageContext={pageContext}>
      <main className="listing_page">
        <header className="listing_header">
          <p className="section_kicker">Index</p>
          <h1>{title}</h1>
          <p>{items.length} items sorted by publication date.</p>
        </header>

        {categories.length ? (
          <nav className="category_nav" aria-label="Categories">
            {categories.map(([slug, label]) => (
              <Link key={slug} to={`/${lang}/${type}/category/${slug}/`}>
                {label}
              </Link>
            ))}
          </nav>
        ) : null}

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
      title={d[pageContext.type] || pageContext.type}
      description={`${d[pageContext.type] || pageContext.type} index`}
      lang={pageContext.lang}
      path={pageContext.currentPath}
      type="page"
      languageLinks={pageContext.languageLinks}
    />
  )
}

export const query = graphql`
  query ListingTemplate {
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
