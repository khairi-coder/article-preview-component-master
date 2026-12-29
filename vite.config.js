import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/article-preview-component-master/",
  plugins: [tailwindcss()],
});
