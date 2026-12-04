import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const baseUrl = env.BASE_URL || process.env.BASE_URL || 'http://localhost:5000';

  return {
    plugins: [react()],
    define: {
      __APP_BASE_URL__: JSON.stringify(baseUrl)
    },
    server: {
      port: 5173
    }
  };
});
