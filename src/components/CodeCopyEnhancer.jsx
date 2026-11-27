import { useEffect } from "react"
import { t } from "../i18n/dictionary"

/** Добавляет кнопку «Копировать» к блокам кода rehype-pretty-code. */
export default function CodeCopyEnhancer({ lang }) {
  useEffect(() => {
    const d = t(lang)
    const cleanups = []
    document.querySelectorAll("[data-rehype-pretty-code-figure]").forEach((figure) => {
      if (figure.querySelector(".code-copy")) return
      const code = figure.querySelector("code")
      if (!code) return

      const button = document.createElement("button")
      button.type = "button"
      button.className = "code-copy"
      button.textContent = d.copy
      const onClick = async () => {
        try {
          await navigator.clipboard.writeText(code.textContent || "")
          button.textContent = d.copied
        } catch (error) {
          button.textContent = d.copyError
        }
        window.setTimeout(() => (button.textContent = d.copy), 1200)
      }
      button.addEventListener("click", onClick)
      figure.appendChild(button)
      cleanups.push(() => button.remove())
    })
    return () => cleanups.forEach((fn) => fn())
  }, [lang])

  return null
}
