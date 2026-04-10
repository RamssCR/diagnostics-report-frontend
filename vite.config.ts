import { coverageConfigDefaults, defineConfig } from 'vitest/config'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import visualizer from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production'

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
      visualizer({
        filename: 'bundle-analysis.html',
      }),
    ],
    server: {
      open: true,
    },
    build: {
      sourcemap: !isProduction,
      minify: !isProduction ? 'esbuild' : false,
      rolldownOptions: {
        output: {
          advancedChunks: {
            groups: [{ name: 'vendor', test: /\/react(?:-dom)?/ }],
          },
        },
      },
    },
    resolve: {
      tsconfigPaths: true,
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['test/setupTests.ts'],
      include: ['test/**/*.test.{ts,tsx}'],
      reporters: ['default', 'html'],
      coverage: {
        provider: 'v8',
        reporter: ['text', 'lcov'],
        exclude: [
          'src/**/*.d.ts',
          'src/App.tsx',
          'src/main.tsx',
          'src/variants/**',
          '**/*.config.*',
          'html/**',
          'coverage/**',
          'dist/**',
          ...coverageConfigDefaults.exclude,
        ],
      },
    },
  }
})
