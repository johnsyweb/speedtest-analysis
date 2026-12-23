import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";

export default defineConfig({
  base: "/speedtest-analysis/",
  root: "web",
  plugins: [
    handlebars({
      partialDirectory: fileURLToPath(
        new URL("./web/partials", import.meta.url),
      ),
    }),
  ],
  build: {
    outDir: "../dist-web",
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    open: true,
  },
});
