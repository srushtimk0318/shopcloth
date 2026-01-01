import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  server: {
    proxy: {
      '/api/v1': {
        target: 'http://localhost:3001', // JSON Server
        changeOrigin: true,
        rewrite: (path) => path.replace('/api/v1', ''),
      },
    },
  },
})
