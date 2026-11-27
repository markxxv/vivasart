import React, { useEffect, useState } from "react"
import { Link } from "gatsby"
import { Menu, X, ChevronRight, Mail } from "lucide-react"
import LanguageSwitcher from "./LanguageSwitcher"
import { t } from "../i18n/dictionary"
import { homePath, getIndexPath } from "../utils/content"

export const navItems = (lang) => {
  const d = t(lang)
  return [
    { key: "home", label: d.nav.home, to: homePath(lang) },
    { key: "portfolio", label: d.nav.portfolio, to: getIndexPath(lang, "portfolio") },
    { key: "blog", label: d.nav.blog, to: getIndexPath(lang, "blog") },
    { key: "lab", label: d.nav.lab, to: getIndexPath(lang, "lab") },
    { key: "about", label: d.nav.about, to: `/${lang}/about` },
    { key: "contacts", label: d.nav.contact, to: `/${lang}/contact` },
  ]
}

export default function Header({ lang, section, languageLinks = [], site = {} }) {
  const d = t(lang)
  const [open, setOpen] = useState(false)
  const items = navItems(lang)

  // Escape закрывает меню
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  const isActive = (key) => key === section || (key === "home" && section === "home")

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link to={homePath(lang)} className="site-header__logo" aria-label={d.logoAlt}>
          <img src="/img/logo.svg" alt="" width="160" height="21" />
        </Link>

        <nav className="site-header__nav" aria-label={d.mainNav}>
          {items.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              className={isActive(item.key) ? "nav-link nav-link--active" : "nav-link"}
              aria-current={isActive(item.key) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <LanguageSwitcher lang={lang} links={languageLinks} />
        </nav>

        <button
          type="button"
          className="site-header__toggle"
          aria-label={open ? d.closeMenu : d.menu}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      <nav id="mobile-nav" className={open ? "mobile-nav is-open" : "mobile-nav"} aria-label={d.mobileNav}>
        {items.map((item) => (
          <Link
            key={item.key}
            to={item.to}
            className="mobile-nav__link"
            aria-current={isActive(item.key) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label} <ChevronRight aria-hidden="true" />
          </Link>
        ))}
        <div className="mobile-nav__footer">
          <LanguageSwitcher lang={lang} links={languageLinks} />
          {site.email ? (
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-2">
              <Mail className="size-4" aria-hidden="true" /> {site.email}
            </a>
          ) : null}
        </div>
      </nav>
    </header>
  )
}
