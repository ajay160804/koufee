import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const panelProxy = {
  '/api': {
    target: 'http://localhost',
    changeOrigin: true,
    rewrite: (path) => '/koufee_panel' + path,
  },
}

// Saat dev & preview, request /api/* diteruskan ke koufee_panel (http://localhost/koufee_panel/api/*)
export default defineConfig({
  plugins: [react()],
  server: { proxy: panelProxy },
  preview: { proxy: panelProxy },
})
