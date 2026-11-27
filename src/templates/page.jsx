import React from "react"
import { graphql } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"

export default function PageTemplate({ data, children, pageContext }) {
  const page = data.mdx.frontmatter

  return (
    <Layout pageContext={pageContext}>
      <main className="single_page">
        <header className="single_page_header">
          <p className="section_kicker">Page</p>
          <h1>{page.title}</h1>
          {page.description ? <p>{page.description}</p> : null}
        </header>
        <article className="mdx_content single_page_content">{children}</article>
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
    type="page"
    languageLinks={pageContext.languageLinks}
  />
)

export const query = graphql`
  query PageTemplate($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
        seoTitle
        description
      }
    }
  }
`
