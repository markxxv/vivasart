import React from "react"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

const BlockImage = ({ block, className = "portfolio_builder_image" }) => {
  const image = getImage(block.image)

  if (!image) return null

  return (
    <figure className={className}>
      <GatsbyImage image={image} alt={block.alt || block.title || "Portfolio image"} />
      {block.caption ? <figcaption>{block.caption}</figcaption> : null}
    </figure>
  )
}

export default function PortfolioBuilder({ blocks = [] }) {
  return (
    <div className="portfolio_builder">
      {blocks.map((block, index) => {
        if (block.type === "text") {
          return (
            <section key={index} className="portfolio_builder_text">
              {block.eyebrow ? <p className="section_kicker">{block.eyebrow}</p> : null}
              {block.title ? <h2>{block.title}</h2> : null}
              {block.body ? <p>{block.body}</p> : null}
            </section>
          )
        }

        if (block.type === "image") {
          return <BlockImage key={index} block={block} />
        }

        if (block.type === "textImage") {
          return (
            <section key={index} className={`portfolio_builder_text_image portfolio_builder_text_image_${block.imagePosition || "right"}`}>
              <div>
                {block.eyebrow ? <p className="section_kicker">{block.eyebrow}</p> : null}
                {block.title ? <h2>{block.title}</h2> : null}
                {block.body ? <p>{block.body}</p> : null}
              </div>
              <BlockImage block={block} className="portfolio_builder_side_image" />
            </section>
          )
        }

        if (block.type === "quote") {
          return (
            <blockquote key={index} className="portfolio_builder_quote">
              <p>{block.body}</p>
              {block.author ? <cite>{block.author}</cite> : null}
            </blockquote>
          )
        }

        return null
      })}
    </div>
  )
}
