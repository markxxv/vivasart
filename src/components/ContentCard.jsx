import React from "react"
import { Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import { getContentPath } from "../utils/content"

export default function ContentCard({ item, variant = "default" }) {
  const fm = item.frontmatter
  const image = getImage(fm.cover)
  const to = getContentPath(fm)

  return (
    <article className={`content_card content_card_${variant}`}>
      <Link to={to} className="content_card_image_link" aria-label={fm.title}>
        {image ? (
          <GatsbyImage image={image} alt={fm.coverAlt || fm.title} className="content_card_image" />
        ) : (
          <div className="content_card_image_placeholder" />
        )}
      </Link>

      <div className="content_card_body">
        <div className="content_card_meta">
          {fm.categoryLabel || fm.category || fm.type}
          {fm.date ? <span>{new Date(fm.date).toLocaleDateString(fm.lang || "ru")}</span> : null}
        </div>
        <h3 className="content_card_title">
          <Link to={to}>{fm.title}</Link>
        </h3>
        {fm.excerpt || fm.description ? <p className="content_card_excerpt">{fm.excerpt || fm.description}</p> : null}
      </div>
    </article>
  )
}
