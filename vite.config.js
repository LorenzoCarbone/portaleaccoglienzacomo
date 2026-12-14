import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

const basePath = process.env.VITE_BASE_PATH || '/portaleaccoglienzacomo/'

export default defineConfig({
  base: basePath,
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['favicon.svg', 'apple-touch-icon-v4.png', 'pwa-192x192-v4.png', 'pwa-512x512-v4.png', 'alert-emergency.png'],
      manifest: {
        id: basePath,
        name: 'HELP APP COMO',
        short_name: 'HELP APP COMO',
        description: 'Mappa interattiva dei servizi per la grave marginalità a Como',
        theme_color: '#124d35',
        background_color: '#f8fafc',
        display: 'standalone',
        orientation: 'portrait',
        start_url: `${basePath}?source=pwa`,
        scope: basePath,
        lang: 'it',
        icons: [
          {
            src: 'pwa-192x192-v4.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'pwa-192x192-v4.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable'
          },
          {
            src: 'pwa-512x512-v4.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'pwa-512x512-v4.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          },
          {
            src: 'apple-touch-icon-v4.png',
            sizes: '180x180',
            type: 'image/png'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,ttf}'],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true
      }
    })
  ]
})
