import { defineConfig, type Connect } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const staticPages = ["about", "contact", "work/devii-ayurvedic-products", "work/island-tea-co"];

function redirectStaticPageDirectories({ middlewares }: { middlewares: Connect.Server }) {
  middlewares.use((request, response, next) => {
    if (!request.url || (request.method !== "GET" && request.method !== "HEAD")) return next();

    const [pathname] = request.url.split("?", 1);
    if (!staticPages.includes(pathname.slice(1))) return next();

    const query = request.url.slice(pathname.length);
    response.writeHead(308, { Location: `${pathname}/${query}` });
    response.end();
  });
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "static-page-directory-redirects",
      configureServer: redirectStaticPageDirectories,
      configurePreviewServer: redirectStaticPageDirectories,
    },
  ],
  build: {
    rolldownOptions: {
      input: [
        path.resolve(__dirname, "index.html"),
        ...staticPages.map((page) => path.resolve(__dirname, page, "index.html")),
      ],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
