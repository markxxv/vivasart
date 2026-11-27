import React from "react"
import { graphql, Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import { ChevronRight } from "lucide-react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import { Tag } from "../components/Cards"
import { t } from "../i18n/dictionary"
import { homePath, getIndexPath } from "../utils/content"

export default function PostTemplate({ data, children, pageContext }) {
  const post = data.mdx.frontmatter
  const cover = getImage(post.cover)
  const { lang } = pageContext
  const d = t(lang)

  return (
    <Layout pageContext={pageContext}>
      <article>
        <header className="article article--flush pt-[60px]">
          <nav className="breadcrumbs mb-6" aria-label={d.breadcrumbs}>
            <Link to={homePath(lang)} className="breadcrumbs__link">
              {d.nav.home}
            </Link>
            <ChevronRight className="breadcrumbs__sep" aria-hidden="true" />
            <Link to={getIndexPath(lang, post.type)} className="breadcrumbs__link">
              {d.nav[post.type]}
            </Link>
          </nav>
          <div className="article__tags">
            <Tag fm={{ ...post, lang }} link />
            {post.displayDate ? (
              <time className="tag" dateTime={post.isoDate}>
                {post.displayDate}
              </time>
            ) : null}
          </div>
          <h1 className="article__title">{post.title}</h1>
        </header>

        {cover ? (
          <figure className="mx-auto max-w-[1290px] px-4">
            <GatsbyImage image={cover} alt={post.coverAlt || post.title} />
          </figure>
        ) : null}

        <div className="article">{children}</div>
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
      type={fm.type}
      languageLinks={pageContext.languageLinks}
      publishedAt={fm.isoDate}
      category={fm.categoryLabel || fm.category}
      image={fm.cover?.publicURL}
      breadcrumbs={[
        { name: d.nav[fm.type], path: getIndexPath(pageContext.lang, fm.type) },
        { name: fm.title, path: pageContext.currentPath },
      ]}
    />
  )
}

export const query = graphql`
  query PostTemplate($id: String!, $lang: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        type
        title
        seoTitle
        description
        displayDate: date(formatString: "D MMMM YYYY", locale: $lang)
        isoDate: date(formatString: "YYYY-MM-DD")
        category
        categoryLabel
        coverAlt
        cover {
          publicURL
          childImageSharp {
            gatsbyImageData(width: 1600, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
          }
        }
      }
    }
  }
`
