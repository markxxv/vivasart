import rehypePrettyCode from "rehype-pretty-code"

const siteUrl = "https://vivasart.com"

const config = {
  siteMetadata: {
    title: "Vivasart",
    titleTemplate: "%s · Vivasart",
    description: "Portfolio, blog and lab of a web designer and full-stack developer.",
    siteUrl,
    author: "Mark Vi",
    defaultLang: "ru",
    languages: ["ru", "en", "es"],
  },
  trailingSlash: "always",
  plugins: [
    `gatsby-plugin-postcss`,
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `content`,
        path: `${process.cwd()}/content`,
      },
    },
    {
      resolve: `gatsby-plugin-mdx`,
      options: {
        extensions: [`.mdx`, `.md`],
        mdxOptions: {
          rehypePlugins: [
            [
              rehypePrettyCode,
              {
                theme: "github-dark-dimmed",
                keepBackground: false,
              },
            ],
          ],
        },
      },
    },
  ],
}

export default config
