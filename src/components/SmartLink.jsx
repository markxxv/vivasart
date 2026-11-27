import React from "react"
import { Link } from "gatsby"
import { isExternal, localizePath } from "../utils/content"

/** Ссылка из данных: внутренние пути через Gatsby Link, внешние/mailto/tel — обычный <a>. */
export default function SmartLink({ to, lang, children, ...props }) {
  const href = localizePath(lang, to)
  if (isExternal(href) || href.includes("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link to={href} {...props}>
      {children}
    </Link>
  )
}
