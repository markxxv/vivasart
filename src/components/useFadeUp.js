import { useEffect } from "react"

/** Замена AOS: добавляет .is-visible элементам .fade-up при появлении во вьюпорте. */
export default function useFadeUp(deps = []) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".fade-up:not(.is-visible)"))
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            io.unobserve(entry.target)
          }
        }),
      { rootMargin: "0px 0px -10% 0px" }
    )
    elements.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
