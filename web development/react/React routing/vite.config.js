import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
// import react from '@vitejs/plugin-react' // include your framework plugin if using one

export default defineConfig({
  plugins: [
    tailwindcss(),
    // react(),
  ],
})