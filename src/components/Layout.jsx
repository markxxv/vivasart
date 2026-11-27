import React from "react"
import Header from "./Header"
import Footer from "./Footer"
import SideLinks from "./SideLinks"
import CodeCopyEnhancer from "./CodeCopyEnhancer"
import useFadeUp from "./useFadeUp"
import { t } from "../i18n/dictionary"

export default function Layout({ children, pageContext = {} }) {
  const { lang = "ru", languageLinks = [], section, currentPath, site = {} } = pageContext
  useFadeUp([currentPath])

  return (
    <div className="site">
      <a href="#main" className="skip-link">
        {t(lang).skip}
      </a>
      <Header lang={lang} section={section} languageLinks={languageLinks} site={site} />
      <SideLinks site={site} />
      <main id="main" className="site__main">
        {children}
      </main>
      <Footer lang={lang} site={site} />
      {["blog", "lab", "portfolio"].includes(section) ? <CodeCopyEnhancer lang={lang} /> : null}
    </div>
  )
}
