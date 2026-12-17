import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import mdx from "@astrojs/mdx";

import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeCitation from "rehype-citation";

import react from "@astrojs/react";

import astroExpressiveCode from "astro-expressive-code";

// https://astro.build/config
//
// GitHub Pages deployment
// -----------------------
// Project page:  https://[USERNAME].github.io/[REPO_NAME]/
//   site: "https://kubrakaracan.github.io", base: "/[REPO_NAME]"
// User/org root: https://[USERNAME].github.io/  (repo named [USERNAME].github.io)
//   site: "https://kubrakaracan.github.io", base: "/"  (or delete the `base` line)
//
// Note: the bundled workflow (.github/workflows/astro.yml) also passes
// --site/--base from actions/configure-pages at build time, which take
// precedence; these values matter for local `npm run build` / `preview`.
export default defineConfig({
  site: "https://kubrakaracan.github.io",
  base: "/teachable-robot",
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      rehypeKatex,
      [
        rehypeCitation,
        {
          bibliography: "bibliography.bib",
          linkCitations: true,
        },
      ],
    ],
  },
  integrations: [
    icon(),
    astroExpressiveCode({
      styleOverrides: {
        borderRadius: "0.5rem",
        borderWidth: "0",
        codeBackground: ({ theme }) =>
          `var(--color-zinc-${theme.type === "dark" ? "800" : "200"})`,
        frames: {
          shadowColor: "transparent",
        },
      },
      themeCssSelector: (theme) =>
        theme.type === "dark" ? `[data-theme="dark"]` : `[data-theme="light"]`,
    }),
    mdx(),
    react(),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Noto Sans",
      cssVariable: "--font-noto-sans",
      weights: ["100 900"],
    },
  ],
  image: {
    responsiveStyles: true,
  },
});
