import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      workbox: {
        navigateFallback: '/index.html',
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },
      manifest: {
        name: 'Primer Parcial',
        short_name: 'Examen',
        description: 'Primer Parcial',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#228be6',
        // ¡IMPORTANTE! Agrega los íconos aquí
        icons: [
          {
            src: '/icons/android-chrome-192x192.png', // Ruta a tu ícono
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/android-chrome-512x512.png', // Ruta a tu ícono
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/icons/apple-touch-icon.png',
            sizes: '180x180',
            type: 'image/png',
            purpose: 'apple touch icon'
          },
          {
            src: '/icons/maskable_icon.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
        screenshots: [
          {
            src: '/screenshots/idyllic-summer-landscape-clear-mountain-lake-alps.webp',
            sizes: '800x541',
            type: 'image/webp',
            platform: 'narrow' 
          },
          {
            src: '/screenshots/Landscape-Photography-steps.jpg',
            sizes: '741x486',
            type: 'image/jpeg',
            platform: 'wide' 
          }
        ]
      }
    })
  ]
})