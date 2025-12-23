import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  server: {
    port: 5002
  },
  plugins: [
    react(),
    federation({
      name: 'usersApp',
      filename: 'remoteEntry.js',
      exposes: {
        './Users': './src/Users.jsx'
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
