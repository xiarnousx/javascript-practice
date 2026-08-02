import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      //'@data': path.resolve(__dirname, 'src/data/context'),
      //'@data': path.resolve(__dirname, 'src/data/reducer'),
      //'@data': path.resolve(__dirname, 'src/data/redux'),
      '@data': path.resolve(__dirname, 'src/data/zustand'),
    },
  },
})
