import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const BACKEND = "http://127.0.0.1:4400";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5400,
    strictPort: true,
    // Browser hanya mengenal port 5400. Vite meneruskan dua alamat ini ke backend.
    proxy: {
      "/api": BACKEND,
      "/games": BACKEND,
    },
  },
});
