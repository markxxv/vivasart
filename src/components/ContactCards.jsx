import React from "react"
import { Phone, Mail } from "lucide-react"
import { t } from "../i18n/dictionary"

export default function ContactCards({ lang, countries = [] }) {
  if (!countries.length) return null
  const d = t(lang).contact
  return (
    <div className="contact-list">
      {countries.map((c) => (
        <div key={c.name} className="contact-card fade-up">
          {c.current ? <span className="status-dot" role="img" aria-label={d.nowHere} title={d.nowHere} /> : null}
          <h2 className="contact-card__country">
            <span className="contact-card__flag" aria-hidden="true">
              {c.flag}
            </span>{" "}
            {c.name}
          </h2>
          {c.phone ? (
            <a className="contact-card__phone" href={c.phoneHref || `tel:${c.code}${c.phone}`.replace(/\s/g, "")}>
              <Phone className="size-5 text-brand" aria-hidden="true" />
              {c.code ? <small>{c.code}</small> : null} {c.phone}
            </a>
          ) : null}
          <br />
          {c.email ? (
            <a className="contact-card__mail" href={`mailto:${c.email}`}>
              <Mail className="size-4" aria-hidden="true" /> {c.email}
            </a>
          ) : null}
        </div>
      ))}
    </div>
  )
}
