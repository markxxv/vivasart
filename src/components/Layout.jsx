import React from "react"
import Header from "./Header"
import Footer from "./Footer"
import CodeCopyEnhancer from "./CodeCopyEnhancer"

export default function Layout({ children, pageContext }) {
  const { lang = "ru", labels = {}, languageLinks = [], section } = pageContext || {}

  return (
    <>
      <Header lang={lang} labels={labels} languageLinks={languageLinks} />
      {children}
      <Footer lang={lang} labels={labels} />
      {section === "lab" ? <CodeCopyEnhancer /> : null}
    </>
  )
}
