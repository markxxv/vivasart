import { useEffect } from "react"

export default function CodeCopyEnhancer() {
  useEffect(() => {
    const figures = document.querySelectorAll("[data-rehype-pretty-code-figure]")

    figures.forEach((figure) => {
      if (figure.querySelector(".code_copy_button")) return

      const pre = figure.querySelector("pre")
      const code = figure.querySelector("code")
      if (!pre || !code) return

      const button = document.createElement("button")
      button.type = "button"
      button.className = "code_copy_button"
      button.textContent = "Copy"
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(code.textContent || "")
          button.textContent = "Copied"
          window.setTimeout(() => {
            button.textContent = "Copy"
          }, 1200)
        } catch (error) {
          button.textContent = "Error"
        }
      })

      figure.appendChild(button)
    })
  }, [])

  return null
}
