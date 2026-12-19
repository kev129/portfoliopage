import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://kev129.github.io/portfoliopage/, so assets need that prefix.
export default defineConfig({
  base: '/portfoliopage/',
  plugins: [react(), tailwindcss()],
})
