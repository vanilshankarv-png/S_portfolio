import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development, requests to /api are forwarded to the Express server.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    watch: { usePolling: true, interval: 1000 },
    proxy: { '/api': 'http://localhost:5000' }
  }
});
