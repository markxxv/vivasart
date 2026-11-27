import React from "react"
import { graphql, Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import { ChevronRight } from "lucide-react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import PortfolioBuilder from "../components/PortfolioBuilder"
import { t } from "../i18n/dictionary"
import { homePath, getIndexPath } from "../utils/content"

export default function PortfolioTemplate({ data, children, pageContext }) {
  const project = data.mdx.frontmatter
  const cover = getImage(project.cover)
  const { lang } = pageContext
  const d = t(lang)

  return (
    <Layout pageContext={pageContext}>
      <article>
        <header className="case-head">
          <nav className="breadcrumbs mb-6 justify-center" aria-label={d.breadcrumbs}>
            <Link to={homePath(lang)} className="breadcrumbs__link">
              {d.nav.home}
            </Link>
            <ChevronRight className="breadcrumbs__sep" aria-hidden="true" />
            <Link to={getIndexPath(lang, "portfolio")} className="breadcrumbs__link">
              {d.nav.portfolio}
            </Link>
          </nav>
          {project.categoryLabel || project.category ? (
            <p className="tag-list mb-3 justify-center">
              <span className="tag">{project.categoryLabel || project.category}</span>
              {project.year || project.yearFromDate ? <span className="tag">{project.year || project.yearFromDate}</span> : null}
            </p>
          ) : null}
          <h1 className="case-head__title">{project.title}</h1>
          {project.description ? <p className="case-head__lead">{project.description}</p> : null}
        </header>

        {cover ? (
          <div className="case-cover">
            <GatsbyImage image={cover} alt={project.coverAlt || project.title} className="case-cover__image" />
          </div>
        ) : null}

        <div className="article">{children}</div>
        <PortfolioBuilder blocks={project.blocks || []} />
      </article>
    </Layout>
  )
}

export const Head = ({ data, pageContext }) => {
  const fm = data.mdx.frontmatter
  const d = t(pageContext.lang)
  return (
    <Seo
      title={fm.seoTitle || fm.title}
      description={fm.description}
      lang={pageContext.lang}
      path={pageContext.currentPath}
      type="portfolio"
      languageLinks={pageContext.languageLinks}
      publishedAt={fm.isoDate}
      category={fm.categoryLabel || fm.category}
      image={fm.cover?.publicURL}
      breadcrumbs={[
        { name: d.nav.portfolio, path: getIndexPath(pageContext.lang, "portfolio") },
        { name: fm.title, path: pageContext.currentPath },
      ]}
    />
  )
}

export const query = graphql`
  query PortfolioTemplate($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
        seoTitle
        description
        year
        yearFromDate: date(formatString: "YYYY")
        isoDate: date(formatString: "YYYY-MM-DD")
        category
        categoryLabel
        coverAlt
        cover {
          publicURL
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
