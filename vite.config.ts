import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      // Vite rewrites the entry <script> and drops `blocking="render"`; add it back so the
      // first frame already shows the page (needed for cross-page view transitions).
      name: "render-blocking-entry",
      enforce: "post",
      transformIndexHtml: (html) => html.replace(/<script type="module" crossorigin/g, '<script type="module" blocking="render" crossorigin'),
    },
  ],
  base: "/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2020",
    outDir: "build",
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        lifeCoach: path.resolve(__dirname, "work/life-coach/index.html"),
      },
    },
  },
});
