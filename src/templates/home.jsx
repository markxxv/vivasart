import React from "react"
import { graphql, Link } from "gatsby"
import { ArrowRight } from "lucide-react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import Icon from "../components/Icon"
import SmartLink from "../components/SmartLink"
import { FolioCard, PostItem, LabCard, EmptyState } from "../components/Cards"
import { t } from "../i18n/dictionary"
import { getIndexPath } from "../utils/content"

const SectionHead = ({ title, more, id }) => (
  <div className="section__head">
    <h2 className="section__title" id={id}>
      {title}
    </h2>
    {more}
  </div>
)

export default function HomeTemplate({ data, pageContext }) {
  const { lang, site = {}, data: home = {} } = pageContext
  const d = t(lang)
  const { hero = {}, intro = {}, services = [], skills = {}, clients = {}, pricing = {} } = home || {}
  const portfolio = data.portfolio.nodes
  const featured = portfolio.slice(0, 4)
  const thumbs = portfolio.slice(4)

  return (
    <Layout pageContext={pageContext}>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        {hero.watermark ? (
          <span className="watermark" aria-hidden="true">
            {hero.watermark}
          </span>
        ) : null}
        <div className="wrap">
          <h1 className="hero__title">
            <span className="reveal-mask">
              <span>
                {hero.title || data.mdx.frontmatter.heroTitle || data.mdx.frontmatter.title}
                {hero.accent ? <i className="hero__accent">{hero.accent}</i> : null}
              </span>
            </span>
          </h1>
          {hero.subtitle ? (
            <p className="hero__subtitle">
              <span className="reveal-mask reveal-mask--delay">
                <span>{hero.subtitle}</span>
              </span>
            </p>
          ) : null}
          {hero.caption ? <p className="hero__caption">{hero.caption}</p> : null}
          {site.services?.length ? (
            <nav className="hero__nav" aria-label={d.footerNav}>
              {site.services.map((s) => (
                <SmartLink key={s.index} lang={lang} to={s.to} className="hero__link">
                  <small className="hero__index">{s.index}</small> {s.title}
                </SmartLink>
              ))}
            </nav>
          ) : null}
        </div>
      </section>

      {/* ---------- Привет! ---------- */}
      {intro.title ? (
        <section className="pb-[60px] lg:pb-[90px]">
          <div className="wrap">
            <div className="intro">
              <div className="intro__card fade-up">
                <p className="intro__title">
                  {intro.title}
                  <br />
                  <small>{intro.subtitle}</small>
                </p>
                <div className="mt-10">
                  {(intro.text || []).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
              {intro.photo ? (
                <figure className="intro__photo fade-up">
                  <img src={intro.photo} alt={intro.photoAlt || ""} width="465" height="736" loading="lazy" />
                </figure>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- Сервисы ---------- */}
      {services.length ? (
        <section className="section" id="services" aria-labelledby="services-title">
          <span className="watermark" aria-hidden="true">
            {d.sections.services}
          </span>
          <div className="wrap">
            <SectionHead id="services-title" title={d.sections.services} />
            <div className="service-grid">
              {services.map((s) => (
                <article key={s.title} className="service-card wipe fade-up">
                  <h3 className="service-card__title">
                    <Icon name={s.icon} className="service-card__icon" />
                    <span className="service-card__label">{s.title}</span>
                  </h3>
                  <p className="service-card__text">{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- Портфолио: 4 крупные + миниатюры ---------- */}
      <section className="section section--dark" aria-labelledby="folio-title">
        <div className="wrap">
          <SectionHead id="folio-title" title={d.sections.portfolio} />
          {portfolio.length ? (
            <>
              <div className="folio-grid">
                {featured.map((node) => (
                  <FolioCard key={node.id} node={node} />
                ))}
              </div>
              {thumbs.length ? (
                <div className="folio-grid folio-grid--thumbs mt-1">
                  {thumbs.map((node) => (
                    <FolioCard key={node.id} node={node} thumb />
                  ))}
                </div>
              ) : null}
              <p className="folio-more">
                <Link to={getIndexPath(lang, "portfolio")} className="btn btn--light">
                  {d.viewAll} <ArrowRight className="btn__icon" aria-hidden="true" />
                </Link>
              </p>
            </>
          ) : (
            <EmptyState>{d.emptyHome}</EmptyState>
          )}
        </div>
      </section>

      {/* ---------- Скиллы ---------- */}
      {skills.groups?.length ? (
        <section className="section" aria-labelledby="skills-title">
          <div className="wrap">
            <SectionHead id="skills-title" title={d.sections.skills} />
            {skills.lead ? <p className="lead home-section__lead">{skills.lead}</p> : null}
            <div className="skills-grid">
              {skills.groups.map((g) => (
                <div key={g.title} className="fade-up">
                  <h3 className="skills-grid__title">{g.title}</h3>
                  <ul className="dash-list">
                    {(g.items || []).map((item) => (
                      <li key={item} className="dash-list__item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- Клиенты ---------- */}
      {clients.logos?.length ? (
        <section className="section section--paper" aria-labelledby="clients-title">
          <div className="wrap">
            <SectionHead id="clients-title" title={d.sections.clients} />
            <div className="clients">
              <div className="logo-wall">
                {clients.logos.map((logo) => (
                  <img key={logo.src} src={logo.src} alt={logo.alt} width="104" height="65" loading="lazy" />
                ))}
              </div>
              {clients.lead ? <p className="lead m-0">{clients.lead}</p> : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- Цены ---------- */}
      {pricing.groups?.length ? (
        <section className="section" aria-labelledby="pricing-title">
          <div className="wrap">
            <SectionHead id="pricing-title" title={d.sections.pricing} />
            {pricing.lead ? <p className="lead home-section__lead">{pricing.lead}</p> : null}
            <div className="pricing-grid">
              {pricing.groups.map((g) => (
                <div key={g.title} className="price-list fade-up">
                  <h3 className="price-list__title">{g.title}</h3>
                  {(g.rows || []).map((row) => (
                    <p key={row.label} className="price-row">
                      {row.label}
                      <span className="price-row__value">
                        {row.price} {row.unit ? <small>{row.unit}</small> : null}
                      </span>
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- Блог ---------- */}
      <section className="section" aria-labelledby="blog-title">
        <div className="wrap">
          <SectionHead
            id="blog-title"
            title={d.sections.blog}
            more={
              data.blog.nodes.length ? (
                <Link to={getIndexPath(lang, "blog")} className="section__more">
                  {d.allPosts}
                </Link>
              ) : null
            }
          />
          <p className="lead home-section__lead">{d.leads.blog}</p>
          <div className="post-list">
            {data.blog.nodes.length ? (
              data.blog.nodes.map((node) => <PostItem key={node.id} node={node} />)
            ) : (
              <EmptyState>{d.emptyHome}</EmptyState>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Лаборатория ---------- */}
      <section className="section section--sand" aria-labelledby="lab-title">
        <div className="wrap">
          <SectionHead
            id="lab-title"
            title={d.sections.lab}
            more={
              data.lab.nodes.length ? (
                <Link to={getIndexPath(lang, "lab")} className="section__more">
                  {d.allNotes}
                </Link>
              ) : null
            }
          />
          <p className="lead">{d.leads.lab}</p>
          {data.lab.nodes.length ? (
            <div className="lab-grid">
              {data.lab.nodes.map((node) => (
                <LabCard key={node.id} node={node} />
              ))}
            </div>
          ) : (
            <EmptyState>{d.emptyHome}</EmptyState>
          )}
        </div>
      </section>
    </Layout>
  )
}

export const Head = ({ data, pageContext }) => (
  <Seo
    title={data.mdx.frontmatter.seoTitle || data.mdx.frontmatter.title}
    description={data.mdx.frontmatter.description}
    lang={pageContext.lang}
    path={pageContext.currentPath}
    canonicalPath={pageContext.canonicalPath}
    type="page"
    languageLinks={pageContext.languageLinks}
    breadcrumbs={[]}
  />
)

export const query = graphql`
  query HomeTemplate($id: String!, $lang: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
        seoTitle
        heroTitle
        description
      }
    }
    portfolio: allMdx(
      filter: { frontmatter: { type: { eq: "portfolio" }, lang: { eq: $lang }, draft: { ne: true } } }
      sort: [{ frontmatter: { featured: DESC } }, { frontmatter: { date: DESC } }]
      limit: 16
    ) {
      nodes {
        id
        frontmatter {
          ...CardFrontmatter
          yearFromDate: date(formatString: "YYYY")
        }
      }
    }
    blog: allMdx(
      filter: { frontmatter: { type: { eq: "blog" }, lang: { eq: $lang }, draft: { ne: true } } }
      sort: { frontmatter: { date: DESC } }
      limit: 7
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
    lab: allMdx(
      filter: { frontmatter: { type: { eq: "lab" }, lang: { eq: $lang }, draft: { ne: true } } }
      sort: { frontmatter: { date: DESC } }
      limit: 9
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
  }
`
