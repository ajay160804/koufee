import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Saat dev, request /api/* diteruskan ke server PHP (php -S localhost:8000 di folder panel)
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:8000' } },
})
