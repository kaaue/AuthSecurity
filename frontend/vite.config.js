import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'https://localhost:60960',
        changeOrigin: true,
        secure: false        // ← accepts the self-signed dev certificate
      }
    }
  }
})