import React from "react"
import { graphql } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import LatestWidget from "../components/LatestWidget"
import { dictionary, filterPublished } from "../utils/content"

export default function HomeTemplate({ data, children, pageContext }) {
  const { lang } = pageContext
  const d = dictionary[lang] || dictionary.ru
  const nodes = filterPublished(data.allMdx.nodes)
  const portfolioItems = nodes.filter((node) => node.frontmatter.type === "portfolio" && node.frontmatter.lang === lang)
  const blogItems = nodes.filter((node) => node.frontmatter.type === "blog" && node.frontmatter.lang === lang)
  const labItems = nodes.filter((node) => node.frontmatter.type === "lab" && node.frontmatter.lang === lang)

  return (
    <Layout pageContext={pageContext}>
      <main className="home_page">
        <section className="home_hero">
          <div className="home_hero_inner">
            <p className="section_kicker">Vivasart / Gatsby starter</p>
            <h1 className="home_hero_title">{data.mdx.frontmatter.heroTitle || data.mdx.frontmatter.title}</h1>
            <p className="home_hero_description">{data.mdx.frontmatter.description}</p>
          </div>
        </section>

        <section className="home_intro">
          <div className="home_intro_content mdx_content">{children}</div>
        </section>

        <section className="home_services">
          <div className="section_header">
            <p className="section_kicker">Structure</p>
            <h2 className="section_title">Content types are ready</h2>
          </div>

          <div className="home_services_grid">
            <article className="service_card">
              <span>01</span>
              <h3>{d.portfolio}</h3>
              <p>Translated portfolio projects with cover, builder blocks and SEO metadata.</p>
            </article>
            <article className="service_card">
              <span>02</span>
              <h3>{d.blog}</h3>
              <p>Language-specific posts with categories, index pages and latest widgets.</p>
            </article>
            <article className="service_card">
              <span>03</span>
              <h3>{d.lab}</h3>
              <p>MDX lab notes with code preview styling powered by rehype-pretty-code.</p>
            </article>
          </div>
        </section>

        <LatestWidget lang={lang} type="portfolio" items={portfolioItems} />
        <LatestWidget lang={lang} type="blog" items={blogItems} />
        <LatestWidget lang={lang} type="lab" items={labItems} />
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
  query HomeTemplate($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
        seoTitle
        heroTitle
        description
      }
    }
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
