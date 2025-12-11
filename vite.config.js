import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Base relativo para funcionar bem no GitHub Pages também.
  base: './',
  plugins: [react()],
})
