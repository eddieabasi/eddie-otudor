import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so one build works at username.github.io
// and at username.github.io/<repo>/.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 4731,
  },
  preview: {
    host: '127.0.0.1',
    port: 4731,
  },
})
