import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  legacy: {
    inconsistentCjsInterop: true  //for broken react-countup package
  },
  plugins: [react(), tailwindcss()],
})
