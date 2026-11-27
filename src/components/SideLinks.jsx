import React from "react"

/** Вертикальные e-mail и телефон по краям экрана (только десктоп, md+). */
export default function SideLinks({ site = {} }) {
  return (
    <>
      {site.email ? (
        <a href={`mailto:${site.email}`} className="side-link side-link--left">
          {site.email}
        </a>
      ) : null}
      {site.phone ? (
        <a href={site.phoneHref || `tel:${site.phone.replace(/\s/g, "")}`} className="side-link side-link--right">
          {site.phone}
        </a>
      ) : null}
    </>
  )
}
