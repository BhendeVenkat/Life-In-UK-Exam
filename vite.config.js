import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the build work at any sub-path, e.g. https://<user>.github.io/Life-In-UK-Exam/
export default defineConfig({
  base: "./",
  plugins: [react()]
});
