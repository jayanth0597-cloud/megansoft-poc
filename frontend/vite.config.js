import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the build works on GitHub Pages (any repo name) or any static host.
  base: './',
  server: {
    port: 5174,
    // In development, calls to /api go to the Python (FastAPI) backend on port 8000.
    proxy: { '/api': 'http://127.0.0.1:8000' },
  },
})
