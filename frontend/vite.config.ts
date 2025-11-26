import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path' // Make sure to import the 'path' module
import { fileURLToPath } from 'url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(fileURLToPath(new URL('.', import.meta.url)), './src'),
    },
  },
  // This part is important for running inside Docker
  server: {
    host: true, // Listen on all addresses, including 0.0.0.0
    port: 8080,
    // This is needed to make hot-reloading work in some Docker setups
    watch: {
      usePolling: true,
    },
    // Proxy API requests to the backend
    proxy: {
      '/api': {
        target: 'http://backend:8000', // The name of the backend service in docker-compose
        changeOrigin: true,
      },
    },
  },
})
