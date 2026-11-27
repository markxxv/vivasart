import React from "react"

const site = {
  title: "Vivasart",
  titleTemplate: "%s · Vivasart",
  description: "Portfolio, blog and lab of a web designer and full-stack developer.",
  siteUrl: "https://vivasart.com",
  author: "Mark Vi",
  email: "markvivas2@gmail.com",
}

const absoluteUrl = (path = "/") => {
  if (path.startsWith("http")) return path
  return `${site.siteUrl}${path}`
}

export default function Seo({
  title,
  description,
  lang = "ru",
  path = "/",
  type = "page",
  languageLinks = [],
  image = "/social-card.png",
  publishedAt,
  category,
}) {
  const metaTitle = title ? site.titleTemplate.replace("%s", title) : site.title
  const metaDescription = description || site.description
  const canonical = absoluteUrl(path)
  const imageUrl = absoluteUrl(image)

  const pageType = type === "portfolio" ? "CreativeWork" : type === "blog" || type === "lab" ? "Article" : "WebPage"

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.siteUrl}/#website`,
        url: site.siteUrl,
        name: site.title,
        inLanguage: lang,
      },
      {
        "@type": "Person",
        "@id": `${site.siteUrl}/#person`,
        name: site.author,
        email: site.email,
        url: site.siteUrl,
      },
      {
        "@type": pageType,
        "@id": `${canonical}#content`,
        url: canonical,
        name: title || site.title,
        headline: title || site.title,
        description: metaDescription,
        image: imageUrl,
        inLanguage: lang,
        author: { "@id": `${site.siteUrl}/#person` },
        publisher: { "@id": `${site.siteUrl}/#person` },
        ...(publishedAt ? { datePublished: publishedAt, dateModified: publishedAt } : {}),
        ...(category ? { articleSection: category } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: site.title,
            item: site.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title || site.title,
            item: canonical,
          },
        ],
      },
    ],
  }

  return (
    <>
      <html lang={lang} />
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonical} />
      {languageLinks.map((link) => (
        <link key={link.lang} rel="alternate" hrefLang={link.lang} href={absoluteUrl(link.path)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={site.siteUrl} />

      <meta property="og:type" content={type === "blog" || type === "lab" ? "article" : "website"} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content={lang} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </>
  )
}
