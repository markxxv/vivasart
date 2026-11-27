import React from "react"
import { graphql, Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import { ArrowUpRight, ArrowRight, Inbox } from "lucide-react"
import { getContentPath, getCategoryPath } from "../utils/content"

/* Общие поля карточек. Даты форматируются в самих запросах (formatString + locale: $lang). */
export const cardFields = graphql`
  fragment CardFrontmatter on MdxFrontmatter {
    type
    lang
    slug
    title
    description
    excerpt
    year
    category
    categoryLabel
    featured
    coverAlt
    cover {
      childImageSharp {
        gatsbyImageData(width: 1200, aspectRatio: 1.714, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
      }
    }
  }
`

export const EmptyState = ({ children }) => (
  <p className="empty-state">
    <Inbox className="icon" aria-hidden="true" /> {children}
  </p>
)

const Tag = ({ fm, link = false }) => {
  if (!fm.category) return null
  const label = fm.categoryLabel || fm.category
  if (link && (fm.type === "blog" || fm.type === "lab")) {
    return (
      <Link to={getCategoryPath(fm.lang, fm.type, fm.category)} className="tag tag--brand relative z-10">
        {label}
      </Link>
    )
  }
  return <span className="tag">{label}</span>
}

/** Большая карточка портфолио (главная): оверлей по hover на десктопе, подпись всегда видна на тач-экранах. */
export const FolioCard = ({ node, thumb = false }) => {
  const fm = node.frontmatter
  const image = getImage(fm.cover)
  const year = fm.year || fm.yearFromDate
  return (
    <Link to={getContentPath(fm)} className={thumb ? "folio-card folio-card--thumb" : "folio-card"}>
      <figure className="folio-card__media">
        {image ? (
          <GatsbyImage image={image} alt="" className="folio-card__image" />
        ) : (
          <span className="folio-card__placeholder" />
        )}
      </figure>
      <span className="folio-card__overlay">
        <ArrowUpRight className="folio-card__arrow" aria-hidden="true" />
        <span className="folio-card__title">{fm.title}</span>
        {year && !thumb ? <span className="folio-card__year">{year}</span> : null}
      </span>
    </Link>
  )
}

/** Плитка страницы /folio с вертикальной подписью. */
export const FolioTile = ({ node }) => {
  const fm = node.frontmatter
  const image = getImage(fm.cover)
  return (
    <Link to={getContentPath(fm)} className="folio-tile fade-up">
      <span className="folio-tile__media">
        {image ? (
          <GatsbyImage image={image} alt={fm.coverAlt || ""} className="folio-tile__image" />
        ) : (
          <span className="folio-tile__placeholder" />
        )}
      </span>
      <h2 className="folio-tile__title">{fm.title}</h2>
    </Link>
  )
}

/** Строка списка /blog и /lab. */
export const EntryRow = ({ node }) => {
  const fm = node.frontmatter
  return (
    <article className="entry fade-up">
      <Link to={getContentPath(fm)} className="entry__link">
        <div>
          <h2 className="entry__title">{fm.title}</h2>
          {fm.excerpt || fm.description ? <p className="entry__excerpt">{fm.excerpt || fm.description}</p> : null}
          <p className="entry__meta tag-list">
            <Tag fm={fm} />
            {fm.displayDate ? (
              <time className="entry__date" dateTime={fm.isoDate}>
                {fm.displayDate}
              </time>
            ) : null}
          </p>
        </div>
        <ArrowRight className="entry__arrow" aria-hidden="true" />
      </Link>
    </article>
  )
}

/** Пост блога на главной. */
export const PostItem = ({ node }) => {
  const fm = node.frontmatter
  return (
    <article className="post-item wipe fade-up">
      <h3 className="post-item__title">
        <Link to={getContentPath(fm)} className="post-item__link">
          {fm.title}
        </Link>
      </h3>
      <p className="post-item__meta tag-list">
        <Tag fm={fm} link />
        {fm.displayDate ? (
          <time className="tag" dateTime={fm.isoDate}>
            {fm.displayDate}
          </time>
        ) : null}
      </p>
    </article>
  )
}

/** Карточка лаборатории на главной. */
export const LabCard = ({ node }) => {
  const fm = node.frontmatter
  return (
    <article className="lab-card wipe fade-up">
      <p className="lab-card__tags">{fm.categoryLabel || fm.category ? <span>{fm.categoryLabel || fm.category}</span> : null}</p>
      <h3 className="lab-card__title">
        <Link to={getContentPath(fm)} className="lab-card__link">
          {fm.title}
        </Link>
      </h3>
      {fm.displayDate ? (
        <time className="lab-card__date" dateTime={fm.isoDate}>
          {fm.displayDate}
        </time>
      ) : null}
    </article>
  )
}

export { Tag }
