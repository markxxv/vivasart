import React from "react"
import { graphql, Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import Layout from "../components/Layout"
import Seo from "../components/Seo"

export default function PostTemplate({ data, children, pageContext }) {
  const post = data.mdx.frontmatter
  const cover = getImage(post.cover)

  return (
    <Layout pageContext={pageContext}>
      <main className="post_page">
        <header className="post_header">
          <div className="post_header_text">
            <Link to={`/${pageContext.lang}/${post.type}/category/${post.category}/`} className="section_kicker">
              {post.categoryLabel || post.category}
            </Link>
            <h1>{post.title}</h1>
            {post.description ? <p>{post.description}</p> : null}
            {post.date ? <time dateTime={post.date}>{new Date(post.date).toLocaleDateString(pageContext.lang)}</time> : null}
          </div>
          {cover ? <GatsbyImage image={cover} alt={post.coverAlt || post.title} className="post_cover" /> : null}
        </header>

        <article className="mdx_content post_content">{children}</article>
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
    type={data.mdx.frontmatter.type}
    languageLinks={pageContext.languageLinks}
    publishedAt={data.mdx.frontmatter.date}
    category={data.mdx.frontmatter.categoryLabel || data.mdx.frontmatter.category}
  />
)

export const query = graphql`
  query PostTemplate($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        type
        title
        seoTitle
        description
        date
        category
        categoryLabel
        coverAlt
        cover {
          childImageSharp {
            gatsbyImageData(width: 1600, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
          }
        }
      }
    }
  }
`
