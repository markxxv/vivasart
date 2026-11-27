import React from "react"
import { Link } from "gatsby"
import Layout from "../components/Layout"
import Seo from "../components/Seo"

const pageContext = {
  lang: "ru",
  labels: { home: "Главная", portfolio: "Работы", blog: "Блог", lab: "Лаборатория" },
  languageLinks: [
    { lang: "ru", label: "RU", path: "/ru/", isCurrent: true },
    { lang: "en", label: "EN", path: "/en/", isCurrent: false },
    { lang: "es", label: "ES", path: "/es/", isCurrent: false },
  ],
}

export default function NotFoundPage() {
  return (
    <Layout pageContext={pageContext}>
      <main className="single_page">
        <header className="single_page_header">
          <p className="section_kicker">404</p>
          <h1>Страница не найдена</h1>
          <p>
            <Link to="/ru/">Вернуться на главную</Link>
          </p>
        </header>
      </main>
    </Layout>
  )
}

export const Head = () => <Seo title="404" description="Page not found" lang="ru" path="/404/" />
