import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/creani/', // IMPORTANT : adapte si le nom du repo change
  plugins: [react()],
})
