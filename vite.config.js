import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.BASE_URL || (process.env.GITHUB_ACTIONS ? '/zen-labs/' : '/'),
  plugins: [react()],
})
