import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["packages/**/*.test.ts", "apps/**/*.test.ts"],
    globals: true
  },
  resolve: {
    alias: {
      "@personal-dashboard/schemas": new URL("./packages/schemas/src/index.ts", import.meta.url).pathname,
      "@personal-dashboard/schemas/": new URL("./packages/schemas/src/", import.meta.url).pathname
    }
  }
});
