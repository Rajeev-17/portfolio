import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // three.js is loaded on demand by the Uses page only.
  build: { chunkSizeWarningLimit: 800 },
})
