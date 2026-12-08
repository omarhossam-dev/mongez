import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@utils': path.resolve(import.meta.dirname, './src/utils'),
      '@pages': path.resolve(import.meta.dirname, './src/pages'),
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@types': path.resolve(import.meta.dirname, './src/types'),
      '@composables': path.resolve(import.meta.dirname, './src/composables'),
      '@db': path.resolve(import.meta.dirname, './src/db')
    }
  }
})
