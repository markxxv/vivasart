import React from "react"
import { graphql } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import Timeline from "../components/Timeline"
import ContactCards from "../components/ContactCards"
import ContactForm from "../components/ContactForm"

/** Обычные страницы (about, contacts и любые новые). Спецблоки выбираются по translationKey. */
export default function PageTemplate({ data, children, pageContext }) {
  const page = data.mdx.frontmatter
  const { lang, translationKey, data: pageData = {} } = pageContext

  if (translationKey === "contacts") {
    return (
      <Layout pageContext={pageContext}>
        <div className="contact-page">
          <span className="watermark" aria-hidden="true">
            Contact
          </span>
          <header className="page-head page-head--center wrap">
            <h1 className="page-head__title">{page.title}</h1>
          </header>
          <div className="wrap">
            <ContactCards lang={lang} countries={pageData?.countries || []} />
          </div>
        </div>
        <div className="form-section">
          <div className="wrap">
            <div className="article article--flush mx-auto pt-10 text-center">{children}</div>
          </div>
          <ContactForm lang={lang} />
        </div>
      </Layout>
    )
  }

  if (translationKey === "about") {
    return (
      <Layout pageContext={pageContext}>
        <header className="page-head page-head--center wrap">
          <h1 className="page-head__title">{page.title}</h1>
          {page.description ? <p className="page-head__lead">{page.description}</p> : null}
        </header>
        <div className="about">
          <div className="article article--flush lead lead--center">{children}</div>
          <span className="divider-v" />
          <Timeline lang={lang} items={pageData?.cv || []} />
        </div>
      </Layout>
    )
  }

  return (
    <Layout pageContext={pageContext}>
      <header className="page-head wrap max-w-article">
        <h1 className="page-head__title">{page.title}</h1>
        {page.description ? <p className="page-head__lead">{page.description}</p> : null}
      </header>
      <article className="article article--flush pb-16">{children}</article>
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
