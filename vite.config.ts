import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        programme: resolve(__dirname, 'programme/index.html'),
        formations: resolve(__dirname, 'formations/index.html'),
        pratique: resolve(__dirname, 'pratique/index.html'),
        fondatrice: resolve(__dirname, 'fondatrice/index.html'),
        questions: resolve(__dirname, 'questions/index.html'),
        acces: resolve(__dirname, 'acces/index.html'),
      },
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
})
