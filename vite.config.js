import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isPreview }) => ({
  plugins: [react()],
  // Preview serves the pre-rendered files like a static host would; dev keeps the single-page fallback.
  appType: isPreview ? 'mpa' : 'spa',
}))
