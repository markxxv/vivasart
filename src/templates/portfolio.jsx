import React from "react"
import { graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import PortfolioBuilder from "../components/PortfolioBuilder"

export default function PortfolioTemplate({ data, children, pageContext }) {
  const project = data.mdx.frontmatter
  const cover = getImage(project.cover)

  return (
    <Layout pageContext={pageContext}>
      <main className="portfolio_page">
        <header className="portfolio_header">
          <div className="portfolio_header_text">
            <p className="section_kicker">{project.categoryLabel || project.category}</p>
            <h1>{project.title}</h1>
            {project.description ? <p>{project.description}</p> : null}
          </div>
          {cover ? <GatsbyImage image={cover} alt={project.coverAlt || project.title} className="portfolio_cover" /> : null}
        </header>

        <article className="mdx_content portfolio_intro">{children}</article>
        <PortfolioBuilder blocks={project.blocks || []} />
      </main>
    </Layout>
  )
}

export const Head = ({ data, pageContext }) => (
  <Seo
    title={data.mdx.frontmatter.seoTitle || data.mdx.frontmatter.title}
    description={data.mdx.frontmatter.description}
    lang={pageContext.lang}
    path={pageContext.currentPath}
    type="portfolio"
    languageLinks={pageContext.languageLinks}
    publishedAt={data.mdx.frontmatter.date}
    category={data.mdx.frontmatter.categoryLabel || data.mdx.frontmatter.category}
  />
)

export const query = graphql`
  query PortfolioTemplate($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
        seoTitle
        description
        date
        category
        categoryLabel
        coverAlt
        cover {
          childImageSharp {
            gatsbyImageData(width: 1800, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
          }
        }
        blocks {
          type
          eyebrow
          title
          body
          caption
          alt
          author
          imagePosition
          image {
            childImageSharp {
              gatsbyImageData(width: 1600, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
            }
          }
        }
      }
    }
  }
`
