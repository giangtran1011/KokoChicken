import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { attendanceApiPlugin } from './server/attendancePlugin.js';

export default defineConfig(({ mode }) => {
  // Nạp ADMIN_PASSWORD, OFFICE_* ... từ .env cho phần server.
  const env = loadEnv(mode, process.cwd(), '');
  for (const [key, value] of Object.entries(env)) {
    if (process.env[key] === undefined) process.env[key] = value;
  }
  return {
    plugins: [react(), attendanceApiPlugin()],
    server: { host: true },
    preview: { host: true },
  };
});
