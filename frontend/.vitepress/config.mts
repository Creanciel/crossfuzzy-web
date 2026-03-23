import { defineConfig } from "vitepress";
import llmstxt from "vitepress-plugin-llms";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: process.env.VITEPRESS_BASE || "/",
  vite: {
    plugins: [llmstxt()],
  },
  srcDir: "docs",

  title: "crossfuzzy",
  description: "A fzf-style fuzzy search UI component for terminals",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      { text: "Documents", link: "/introduction/what_is_crossfuzzy" },
    ],

    sidebar: [
      {
        text: "Introduction",
        items: [
          { text: "What is crossfuzzy?", link: "/introduction/what_is_crossfuzzy" },
          { text: "Getting Started", link: "/introduction/getting_started" },
        ],
      },
      {
        text: "Examples",
        items: [
          { text: "Basic", link: "/examples/basic" },
          { text: "Fullscreen", link: "/examples/fullscreen" },
          { text: "Custom Preview", link: "/examples/custom_preview" },
          { text: "Options", link: "/examples/options" },
        ],
      },
    ],

    socialLinks: [{ icon: "github", link: "https://github.com/Creanciel/crossfuzzy" }],
  },
});
