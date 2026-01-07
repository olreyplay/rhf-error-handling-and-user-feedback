import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/rhf-error-handling-and-user-feedback/",
  plugins: [react()],
});
