// @ts-check
import { defineConfig } from "astro/config";

// Static-first, content-focused build. No backend this pass.
// Image optimisation uses the built-in sharp service.
export default defineConfig({
  site: "https://benedicts.example", // TODO: set real production domain
  build: { inlineStylesheets: "auto" },
  devToolbar: { enabled: false },
  image: {
    // Allow the built-in <Image> pipeline to process local assets in /public via import.
    // Higgsfield-generated stills live in src/assets so they are optimised at build time.
    service: { entrypoint: "astro/assets/services/sharp" },
  },
});
