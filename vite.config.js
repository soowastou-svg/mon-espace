
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/mon-espace/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: false,
      includeAssets: [
        'icon-192.png',
        'icon-512.png'
      ],
      workbox: {
        globPatterns: [
          '**/*.{js,css,html,ico,png,svg,webmanifest}'
        ]
      }
    })
  ]
})
