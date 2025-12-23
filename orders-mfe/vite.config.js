import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  server: {
    port: 5001
  },
  plugins: [
    react(),
    federation({
      name: 'ordersApp',
      filename: 'remoteEntry.js',
      exposes: {
        './Orders': './src/Orders.jsx'
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true }
      }
    })
  ],
  build: {
    target: 'esnext'
  }
})
