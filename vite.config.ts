import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/poe2-spark-comet-companion/',
  plugins: [react(), tailwindcss()],
});
