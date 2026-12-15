import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import rio from './api/rio.js'

// No `npm run dev` não existe a Vercel, então o próprio Vite responde /api/rio
const apiLocal = {
  name: 'api-local',
  configureServer(server) {
    server.middlewares.use('/api/rio', rio)
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiLocal],
})
