import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Atlas-Social/' // اسم الريبو بتاعك بالضبط
})
