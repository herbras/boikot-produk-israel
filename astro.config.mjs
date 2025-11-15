import { defineConfig } from "astro/config";
import UnoCSS from "@unocss/astro";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: 'https://murunah.id',
  integrations: [UnoCSS()],
  output: "server",
  image: {
    service: {
      entrypoint: 'astro/assets/services/noop'
    }
  },
  adapter: cloudflare({
    mode: 'directory',
    imageService: 'passthrough'
  })
});