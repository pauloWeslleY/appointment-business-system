import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      routesDirectory: './src/pages',
      generatedRouteTree: './src/routeTree.gen.ts',
      routeToken: 'layout',
    }),
    react(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    open: true,
    proxy: {
      '/__api': {
        target: 'https://back-end-appointment-system.onrender.com',
        changeOrigin: true,
        cookieDomainRewrite: '',
        rewrite: (path) => path.replace(/^\/__api/, ''),
      },
    },
  },
  preview: {
    proxy: {},
  },
})
