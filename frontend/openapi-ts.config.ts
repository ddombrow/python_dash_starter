import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "../openapi.json",
  output: {
    path: "src/types/generated",
  },
  plugins: [
    "@hey-api/typescript",
    "@hey-api/client-fetch",
  ],
});
