import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => ({
  plugins: [react()],
  // - Desarrollo: raíz.
  // - Web (GitHub Pages): el sitio vive en /MovieOrg/.
  // - Escritorio (Electron): se abre con file://, así que las rutas deben ser relativas.
  base: command !== 'build' ? '/' : mode === 'desktop' ? './' : '/MovieOrg/',
  server: {
    host: true,
    allowedHosts: true,
    port: 5173,
  },
  preview: {
    host: true,
    allowedHosts: true,
    port: 4173,
  },
}))
