import React from "react"
import { Link } from "gatsby"
import ContentCard from "./ContentCard"
import { dictionary, getIndexPath, sortByDateDesc } from "../utils/content"

export default function LatestWidget({ items = [], lang = "ru", type = "portfolio", title, description }) {
  const d = dictionary[lang] || dictionary.ru
  const visibleItems = sortByDateDesc(items).slice(0, 6)
  const sectionTitle = title || (type === "portfolio" ? d.latestPortfolio : type === "lab" ? d.latestLab : d.latestBlog)

  return (
    <section className="latest_widget">
      <div className="latest_widget_header">
        <div>
          <p className="section_kicker">Latest</p>
          <h2 className="section_title">{sectionTitle}</h2>
          {description ? <p className="section_description">{description}</p> : null}
        </div>
        <Link to={getIndexPath(lang, type)} className="section_link">
          {d.viewAll}
        </Link>
      </div>

      <div className="latest_widget_grid">
        {visibleItems.map((item) => (
          <ContentCard key={item.id} item={item} variant={type} />
        ))}
      </div>
    </section>
  )
}
