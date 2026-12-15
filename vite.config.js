import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    environmentOptions: {
      jsdom: { url: 'http://localhost:5173/' },
    },
    setupFiles: ['./src/__tests__/setup.js'],
    coverage: {
      provider: 'v8',
      include: [
        'src/App.jsx',
        'src/components/**/*.{js,jsx}',
        'src/pages/**/*.{js,jsx}',
        'src/controller/**/*.{js,jsx}',
        'src/graphql/**/*.{js,jsx}',
      ],
      exclude: [
        'src/**/*.test.{js,jsx}',
        'src/**/*.spec.{js,jsx}',
        'src/**/__tests__/**',
        'src/mocks/**',
      ],
      reporter: ['text', 'html'],
      thresholds: {
        statements: 90,
        functions: 90,
        lines: 90,
      },
    },
  },
})
