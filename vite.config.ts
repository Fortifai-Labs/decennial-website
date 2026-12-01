import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // three.js is about 720 kB and loads on its own, only when the globe nears the viewport
    chunkSizeWarningLimit: 800,
  },
  server: {
    port: 5199,
    strictPort: true,
  },
})
