// @req HST-003, HST-006, ARC-018
// One bundle (custom_components/nh/www/nh.js) that holds both hosts: the panel element and the Lovelace cards.
// `npm run dev` serves it from the dev server so HA can load the resource from there (HST-006).
import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    outDir: "custom_components/nh/www",
    emptyOutDir: true,
    sourcemap: "hidden", // maps stay local (git-ignored); the committed bundle does not point to them
    lib: { entry: "hosts/entry.ts", formats: ["es"], fileName: () => "nh.js" },
    rollupOptions: { output: { codeSplitting: false } },
    target: "es2022",
  },
  server: { host: true, port: 5173, cors: true, origin: "http://localhost:5173" },
  test: {
    environment: "jsdom",
    include: ["test/**/*.test.ts", "src/**/*.test.ts", "hosts/**/*.test.ts"],
    restoreMocks: true,
  },
});
