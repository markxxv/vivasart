import "@fontsource-variable/inter"
import "./src/styles/app.css"

// iOS Safari включает :active только при наличии touch-слушателя
export const onClientEntry = () => {
  document.addEventListener("touchstart", () => {}, { passive: true })
}
