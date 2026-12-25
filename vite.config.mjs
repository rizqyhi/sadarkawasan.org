import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Keep reading the VUE_APP_* names already used in .env files
  envPrefix: ['VITE_', 'VUE_APP_'],

  plugins: [
    vue(),
    tailwindcss(),
    VitePWA({
      // Same file name as before, so returning visitors get the new version
      filename: 'service-worker.js',
      injectRegister: null,
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,wasm,sqlite}', 'data/indonesia.min.geojson'],
        cleanupOutdatedCaches: true
      }
    })
  ],

  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },

  server: { port: 8080 },

  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.spec.js']
  }
})
