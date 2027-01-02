import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const outDir = await mkdtemp(join(root, '.prerender-'))

try {
  // Compile the existing React app for build-time rendering only; there is no production server.
  await build({
    root,
    configFile: false,
    base: process.env.FIGMA_PUBLIC_URL ? `${process.env.FIGMA_PUBLIC_URL}/` : '/',
    plugins: [react()],
    publicDir: false,
    logLevel: 'warn',
    build: {
      ssr: join(root, 'src/entry-server.tsx'),
      outDir,
      rolldownOptions: { output: { entryFileNames: 'entry.mjs' } },
    },
  })

  const { renderHomepage } = await import(pathToFileURL(join(outDir, 'entry.mjs')).href)
  const indexPath = join(root, 'dist/index.html')
  const shell = await readFile(indexPath, 'utf8')
  const mount = '<div id="root"></div>'
  if (!shell.includes(mount)) throw new Error('Could not find the homepage mount in the Vite build')
  await writeFile(indexPath, shell.replace(mount, () => `<div id="root">${renderHomepage()}</div>`))
  console.log('Prerendered the portfolio homepage into dist/index.html')
} finally {
  await rm(outDir, { recursive: true, force: true })
}
