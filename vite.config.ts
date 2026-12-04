import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { VitePWA } from 'vite-plugin-pwa'
import checker from 'vite-plugin-checker'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => ({
  base: command === 'build' ? '/amici-del-10/' : '/',
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    checker({
      eslint: {
        lintCommand: 'eslint .',
        useFlatConfig: true
      },
      overlay: { initialIsOpen: 'error', position: 'br' }
    }),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: Boolean(mode === 'development')
      },
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: 'Gli Amici del 10',
        short_name: 'AmiciDel10',
        description: 'Gli Amici del 10: math game for children',
        theme_color: '#3f8fcc',
        background_color: '#3f8fcc',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  server: {
    host: true
  },
  preview: {
    host: true
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
}))
