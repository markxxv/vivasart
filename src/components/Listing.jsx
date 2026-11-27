import React from "react"
import { Link } from "gatsby"
import { FolioTile, EntryRow, EmptyState } from "./Cards"
import { t } from "../i18n/dictionary"
import { getCategoryPath } from "../utils/content"

export const CategoryNav = ({ lang, type, items, current }) => {
  const d = t(lang)
  const categories = Array.from(
    new Map(
      items
        .filter((i) => i.frontmatter.category)
        .map((i) => [i.frontmatter.category, i.frontmatter.categoryLabel || i.frontmatter.category])
    ).entries()
  )
  if (!categories.length || type === "portfolio") return null
  return (
    <nav className="tag-cloud listing__nav" aria-label={d.categories}>
      {categories.map(([slug, label]) => (
        <Link
          key={slug}
          to={getCategoryPath(lang, type, slug)}
          className={slug === current ? "tag-cloud__link tag-cloud__link--active" : "tag-cloud__link"}
          aria-current={slug === current ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}

export const ListingBody = ({ lang, type, items }) => {
  const d = t(lang)
  if (!items.length) return <EmptyState>{d.empty}</EmptyState>
  if (type === "portfolio") {
    return (
      <div className="folio-index">
        {items.map((node) => (
          <FolioTile key={node.id} node={node} />
        ))}
      </div>
    )
  }
  return (
    <div className="entry-list">
      {items.map((node) => (
        <EntryRow key={node.id} node={node} />
      ))}
    </div>
  )
}
