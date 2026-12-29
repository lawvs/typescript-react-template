import { execFileSync } from 'node:child_process'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig, runnerImport } from 'vite'
import pkg from './package.json' with { type: 'json' }

function getGitVersion() {
  try {
    return execFileSync('git', ['describe', '--always', '--dirty'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return ''
  }
}

export default defineConfig(({ mode }) => {
  const ci = Boolean(process.env.CI)
  const staticOnly = mode === 'static'
  return {
    base: process.env.PUBLIC_URL
      ? new URL(process.env.PUBLIC_URL).pathname
      : './',
    server: { port: 3000, open: true },
    build: { sourcemap: ci, assetsInlineLimit: 10000 },
    define: {
      'import.meta.env.VITE_PROJECT_NAME': JSON.stringify(pkg.name),
      'import.meta.env.VITE_DESCRIPTION': JSON.stringify(pkg.description),
      'import.meta.env.CI': ci,
      'import.meta.env.BUILD_DATE': JSON.stringify(new Date().toISOString()),
      'import.meta.env.VERSION': JSON.stringify(getGitVersion()),
    },
    plugins: [
      react(),
      (staticOnly || mode === 'prerender') && {
        name: 'prerender',
        apply: 'build',
        transformIndexHtml: {
          order: 'pre',
          async handler(html) {
            const { module } = await runnerImport<
              typeof import('./scripts/prerender')
            >('./scripts/prerender.tsx')
            const template = staticOnly
              ? html.replace(
                  '<script type="module" src="/src/index.tsx"></script>',
                  '',
                )
              : html
            return module.prerender(template, staticOnly)
          },
        },
      },
      ci && visualizer({ filename: 'report.html', emitFile: true }),
    ],
  }
})
