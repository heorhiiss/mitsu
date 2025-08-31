import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
  },
  resolve: {
    alias: {
      '@/shared': path.resolve(__dirname, './src/shared'),
      '@/queries': path.resolve(__dirname, './src/queries'),
      '@/app': path.resolve(__dirname, './src/app'),
      '@/home': path.resolve(__dirname, './src/home'),
      '@/search': path.resolve(__dirname, './src/search'),
    },
  },
  envPrefix: 'EXPOSED_',
});
