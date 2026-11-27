import React from "react"
import { Link } from "gatsby"

export default function Footer({ lang = "ru", labels = {} }) {
  return (
    <footer className="main_footer">
      <div className="main_footer_inner">
        <div>
          <p className="main_footer_logo">Vivasart</p>
          <p className="main_footer_text">Web design, development, portfolio, blog and lab.</p>
        </div>

        <nav className="main_footer_nav" aria-label="Footer navigation">
          <Link to={`/${lang}/portfolio/`}>{labels.portfolio || "Portfolio"}</Link>
          <Link to={`/${lang}/blog/`}>{labels.blog || "Blog"}</Link>
          <Link to={`/${lang}/lab/`}>{labels.lab || "Lab"}</Link>
        </nav>
      </div>
    </footer>
  )
}
