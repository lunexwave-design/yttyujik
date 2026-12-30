import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const BACKEND = 'https://ideathon-backend-7gbf.onrender.com';

const proxy = {
  '/api-proxy': {
    target: BACKEND,
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api-proxy/, ''),
  },
};

export default defineConfig({
  plugins: [react()],
  server: { host: '0.0.0.0', port: 3000, allowedHosts: true, proxy },
  preview: { host: '0.0.0.0', port: 3000, allowedHosts: true, proxy },
});
