import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build } from 'vite'

/** Render the exported homepage intro at build time; no runtime server is needed. */
export async function prerenderHome(root: string) {
  const temporary = fs.mkdtempSync(path.join(root, 'node_modules', '.portfolio-render-'))
  try {
    const result = await build({
      configFile: false,
      root,
      publicDir: false,
      logLevel: 'warn',
      plugins: [react()],
      build: {
        ssr: path.join(root, 'src/home-prerender.tsx'),
        outDir: temporary,
        rolldownOptions: { output: { entryFileNames: 'homepage.mjs' } },
      },
    })
    if (!result) throw new Error('The homepage prerender did not produce a bundle.')
    const renderer = await import(pathToFileURL(path.join(temporary, 'homepage.mjs')).href)
    return renderer.renderHomepage() as string
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true })
  }
}
