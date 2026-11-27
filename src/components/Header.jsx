import React from "react"
import { Link } from "gatsby"
import LanguageSwitcher from "./LanguageSwitcher"

export default function Header({ lang = "ru", labels = {}, languageLinks = [] }) {
  const homePath = `/${lang}/`

  return (
    <header className="main_header">
      <div className="main_header_inner">
        <Link to={homePath} className="main_header_logo" aria-label="Vivasart home">
          Vivasart
        </Link>

        <nav className="main_header_nav" aria-label="Main navigation">
          <Link className="main_header_nav_link" to={homePath}>
            {labels.home || "Home"}
          </Link>
          <Link className="main_header_nav_link" to={`/${lang}/portfolio/`}>
            {labels.portfolio || "Portfolio"}
          </Link>
          <Link className="main_header_nav_link" to={`/${lang}/blog/`}>
            {labels.blog || "Blog"}
          </Link>
          <Link className="main_header_nav_link" to={`/${lang}/lab/`}>
            {labels.lab || "Lab"}
          </Link>
        </nav>

        <LanguageSwitcher links={languageLinks} />
      </div>
    </header>
  )
}
