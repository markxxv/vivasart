import React from "react"
import { Link } from "gatsby"
import { languageLabels, t } from "../i18n/dictionary"

export default function LanguageSwitcher({ lang, links = [] }) {
  return (
    <nav className="lang-switch" aria-label={t(lang).languageNav}>
      {links.map((link) => (
        <Link
          key={link.lang}
          to={link.path}
          hrefLang={link.lang}
          lang={link.lang}
          className={link.isCurrent ? "lang-switch__link lang-switch__link--active" : "lang-switch__link"}
          aria-current={link.isCurrent ? "true" : undefined}
        >
          {languageLabels[link.lang]}
        </Link>
      ))}
    </nav>
  )
}
