import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build:single` produces one self-contained HTML file (fonts inlined)
export default defineConfig(({ mode }) => ({
  base: '/Flor-/', // <-- Agrega esta línea con el nombre exacto de tu repo
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: { assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096, chunkSizeWarningLimit: 2000 },
}))
