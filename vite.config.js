import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sms: resolve(__dirname, 'sms-terms/index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        smsOptIn: resolve(__dirname, 'sms-opt-in/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
      },
    },
  },
})
