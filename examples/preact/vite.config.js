import preact from "@preact/preset-vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [preact()],
  resolve: {
    alias: {
      // fmicon-react imports React; preact/compat provides the same API
      // on top of Preact, so the components run unchanged.
      react: "preact/compat",
      "react-dom": "preact/compat",
    },
  },
});
