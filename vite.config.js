import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Supreme-Hospital-Website/",
  plugins: [react()],
  build: { target: "es2019", cssCodeSplit: false },
});
