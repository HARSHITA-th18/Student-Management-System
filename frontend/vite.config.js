import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const apiProxy = () => ({
  target: 'http://localhost:5000',
  changeOrigin: true,
  // Keep SPA deep links from being mistaken for API requests.
  bypass: (request) => request.headers.accept?.includes('text/html') ? '/index.html' : undefined,
})

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/auth': apiProxy(),
      '/students': apiProxy(),
      '/faculty': apiProxy(),
      '/courses': apiProxy(),
    },
  },
})