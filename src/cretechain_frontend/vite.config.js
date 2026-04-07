import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  root: ".",
  build: {
    outDir: "dist",
    rollupOptions: {
      input: "index.html",
    },
  },
  resolve: {
    alias: {
      // Alias for canister JS bindings
      "declarations/cretechain_backend": path.resolve(__dirname, "../declarations/cretechain_backend"),
    },
  },
});