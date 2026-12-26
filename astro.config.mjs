import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://www.roqua.nl',
  // Zelfde map als voorheen, dus de deploy-stap hoeft niet te veranderen.
  outDir: './output',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
})
