import React from "react"
import "@fontsource-variable/inter"
import "./src/styles/app.css"

// Класс .js включает анимации .fade-up только когда JavaScript доступен
export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <script
      key="js-class"
      dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }}
    />,
  ])
}
