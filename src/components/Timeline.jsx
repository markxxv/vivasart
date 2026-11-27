import React from "react"
import { t } from "../i18n/dictionary"

/** CV-таймлайн: записи с group present|past, разделители «Настоящее / Прошлое». */
export default function Timeline({ lang, items = [] }) {
  if (!items.length) return null
  const d = t(lang)
  const groups = ["present", "past"].map((g) => [g, items.filter((i) => (i.group || "past") === g)])
  return (
    <section aria-labelledby="cv-title">
      <h2 id="cv-title" className="sr-only">
        {d.cv.title}
      </h2>
      <ul className="timeline">
        {groups.map(([group, list]) =>
          list.length ? (
            <React.Fragment key={group}>
              <li className="timeline__break" aria-hidden="false">
                {d.cv[group]}
              </li>
              {list.map((item, i) => (
                <li key={`${group}-${i}`} className="timeline__item fade-up">
                  <span className="timeline__period">{item.period}</span> {item.role}
                  {item.city ? <small className="timeline__place">{item.city}</small> : null}
                </li>
              ))}
            </React.Fragment>
          ) : null
        )}
      </ul>
    </section>
  )
}
