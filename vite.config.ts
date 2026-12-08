import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      enforce: "pre",
      ...mdx({
        // Esta línea es la llave: conecta el MDX con tu MineralComponents
        providerImportSource: "@mdx-js/react",
      }),
    },
    react(),
  ],
});
