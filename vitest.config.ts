import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';
import { fileURLToPath, URL } from 'node:url';
export default defineConfig({ plugins: [react()], resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)), 'npm:zod@3.25.76': 'zod' } }, test: { environment: 'jsdom', globals: true, include: ['src/**/*.{test,spec}.{ts,tsx}', 'tests/**/*.test.ts'], setupFiles: ['./src/test/setup.ts'] } });
