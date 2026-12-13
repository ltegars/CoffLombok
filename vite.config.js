import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Pisahkan Framer Motion ke chunk tersendiri: dapat di-cache
        // secara terpisah dan tidak membebani bundle utama.
        // (Rolldown/Vite 8 hanya menerima manualChunks berbentuk fungsi.)
        manualChunks(id) {
          if (id.includes("framer-motion") || id.includes("motion-dom") || id.includes("motion-utils")) {
            return "framer";
          }
        },
      },
    },
  },
});
