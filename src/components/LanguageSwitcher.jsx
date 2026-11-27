import React from "react"
import { Link } from "gatsby"

export default function LanguageSwitcher({ links = [] }) {
  return (
    <nav className="main_header_lang" aria-label="Language switcher">
      {links.map((link) => (
        <Link
          key={link.lang}
          to={link.path}
          className={link.isCurrent ? "main_header_lang_link main_header_lang_link_active" : "main_header_lang_link"}
          hrefLang={link.lang}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
