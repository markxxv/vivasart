import React from "react"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

const BlockImage = ({ block }) => {
  const image = getImage(block.image)
  if (!image) return null
  return (
    <figure className="builder__figure fade-up">
      <GatsbyImage image={image} alt={block.alt || block.title || ""} />
      {block.caption ? <figcaption>{block.caption}</figcaption> : null}
    </figure>
  )
}

const TextContent = ({ block, Heading = "h2" }) => (
  <>
    {block.eyebrow ? <p className="builder__eyebrow">{block.eyebrow}</p> : null}
    {block.title ? <Heading className="builder__title">{block.title}</Heading> : null}
    {block.body ? <p className="builder__body">{block.body}</p> : null}
  </>
)

/** Блоки кейса из frontmatter: text, image, textImage, quote. */
export default function PortfolioBuilder({ blocks = [] }) {
  if (!blocks.length) return null
  return (
    <div className="builder">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "text":
            return (
              <section key={index} className="builder__text fade-up">
                <TextContent block={block} />
              </section>
            )
          case "image":
            return <BlockImage key={index} block={block} />
          case "textImage":
            return (
              <section
                key={index}
                className={`builder__split ${block.imagePosition === "left" ? "builder__split--left" : ""}`}
              >
                <div className="fade-up">
                  <TextContent block={block} />
                </div>
                <BlockImage block={block} />
              </section>
            )
          case "quote":
            return (
              <blockquote key={index} className="blockquote builder__quote fade-up">
                {block.body}
                {block.author ? <strong className="blockquote__author">{block.author}</strong> : null}
              </blockquote>
            )
          default:
            return null
        }
      })}
    </div>
  )
}
