import React from "react"
import { t } from "../i18n/dictionary"

const site = {
  title: "Vivasart",
  titleTemplate: "%s · Vivasart",
  description: "Web designer and full-stack developer in Spain and Sweden.",
  siteUrl: "https://vivasart.com",
  author: "Mark Vi",
}

const absoluteUrl = (path = "/") => (path.startsWith("http") ? path : `${site.siteUrl}${path}`)

export default function Seo({
  title,
  description,
  lang = "ru",
  path = "/",
  canonicalPath,
  type = "page",
  languageLinks = [],
  image = "/social-card.png",
  publishedAt,
  category,
  noindex = false,
  breadcrumbs = [],
}) {
  const metaTitle = title ? site.titleTemplate.replace("%s", title) : site.title
  const metaDescription = description || site.description
  const canonical = absoluteUrl(canonicalPath || path)
  const imageUrl = absoluteUrl(image)
  const locale = t(lang).locale
  const isArticle = type === "blog" || type === "lab"
  const pageType = type === "portfolio" ? "CreativeWork" : isArticle ? "BlogPosting" : "WebPage"

  const crumbs = [{ name: site.title, path: `/${lang}` }, ...breadcrumbs]
  if (!breadcrumbs.length && title) crumbs.push({ name: title, path })

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.siteUrl}/#website`, url: site.siteUrl, name: site.title, inLanguage: lang },
      {
        "@type": "Person",
        "@id": `${site.siteUrl}/#person`,
        name: site.author,
        jobTitle: "Web designer & full-stack developer",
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
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: absoluteUrl(c.path),
        })),
      },
    ],
  }

  return (
    <>
      <html lang={lang} />
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      {noindex ? <meta name="robots" content="noindex, follow" /> : <link rel="canonical" href={canonical} />}
      {!noindex &&
        languageLinks.map((link) => (
          <link key={link.lang} rel="alternate" hrefLang={link.lang} href={absoluteUrl(link.path)} />
        ))}
      {!noindex && languageLinks.length ? <link rel="alternate" hrefLang="x-default" href={`${site.siteUrl}/`} /> : null}

      <meta property="og:type" content={isArticle ? "article" : "website"} />
      <meta property="og:site_name" content={site.title} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content={locale} />
      {languageLinks
        .filter((l) => !l.isCurrent && l.translated)
        .map((l) => (
          <meta key={`og-${l.lang}`} property="og:locale:alternate" content={t(l.lang).locale} />
        ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="theme-color" content="#cc0000" />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </>
  )
}
