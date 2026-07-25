import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const resolveSrc = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  // GitHub Pages project site: https://edtripodi.github.io/minifinca_tuluz/
  base: "/minifinca_tuluz/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@core": resolveSrc("./src/core"),
      "@pages": resolveSrc("./src/pages"),
      "@data": resolveSrc("./src/data"),
      "@styles": resolveSrc("./src/styles"),
    },
  },
});
