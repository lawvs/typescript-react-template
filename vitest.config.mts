import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    clearMocks: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{js,ts,tsx}'],
      reporter: ['text', 'lcov', 'json', 'clover'],
    },
  },
})
