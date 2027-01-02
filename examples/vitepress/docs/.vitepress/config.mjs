import { defineConfig } from "vitepress";

export default defineConfig({
  title: "fmicon with VitePress",
  description: "Using fmicon-vue icons in a VitePress docs site",
  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Guide", link: "/guide" },
    ],
    sidebar: [
      {
        text: "Example",
        items: [
          { text: "Home", link: "/" },
          { text: "Guide", link: "/guide" },
        ],
      },
    ],
  },
});
