import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Criteria 7: Base Path [cite: 141]
  base: '/midterm-item-manager-app/', 
})