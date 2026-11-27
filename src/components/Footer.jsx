import React from "react"
import SmartLink from "./SmartLink"
import { t } from "../i18n/dictionary"

export default function Footer({ lang, site = {} }) {
  const d = t(lang)
  const services = site.services || []

  return (
    <footer className="site-footer">
      <div className="wrap">
        {services.length ? (
          <nav className="footer-nav" aria-label={d.footerNav}>
            {services.map((s) => (
              <SmartLink key={s.index} lang={lang} to={s.to} className="footer-nav__link">
                {s.title}
                <small className="footer-nav__caption">
                  {s.index} {s.caption}
                </small>
              </SmartLink>
            ))}
          </nav>
        ) : null}
        <p className="footer-line">
          <img src="/img/made_in.svg" alt={d.madeIn} width="110" height="36" />
          {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : null}
        </p>
      </div>
    </footer>
  )
}
