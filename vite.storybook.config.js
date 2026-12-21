import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// The storybook version lives in storybook/ and is published at /storybook/
export default defineConfig({
  root: resolve(__dirname, 'storybook'),
  base: './',
  publicDir: resolve(__dirname, 'public'),
  plugins: [react()],
  build: { outDir: resolve(__dirname, 'dist/storybook'), emptyOutDir: true, assetsInlineLimit: 4096 },
  server: { fs: { allow: [resolve(__dirname)] } },
})
