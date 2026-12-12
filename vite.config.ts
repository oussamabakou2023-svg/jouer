import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  base: '/jouer/', // تم التعديل هنا
  plugins: [react(), tailwindcss(), viteSingleFile()],
})
