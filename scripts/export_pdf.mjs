import { spawn } from 'node:child_process'
import fs from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import { createRequire } from 'node:module'
import { PDFDocument } from 'pdf-lib'

const require = createRequire(import.meta.url)
const playwrightPath = process.env.PLAYWRIGHT_PKG || '/home/vimkim/.local/share/mise/installs/npm-playwright/1.64.1/node_modules/playwright'
const { chromium } = require(playwrightPath)

async function findFreePort() {
  return await new Promise((resolve, reject) => {
    const srv = net.createServer()
    srv.unref()
    srv.on('error', reject)
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address()
      srv.close(err => (err ? reject(err) : resolve(port)))
    })
  })
}

const ROOT = process.cwd()
const PORT = Number(process.env.EXPORT_PORT) || await findFreePort()
const TOTAL_SLIDES = 29
const OUT_PDF = path.join(ROOT, 'vimrc-2026-vimkim-slides.pdf')

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {}
    await new Promise(r => setTimeout(r, 250))
  }
  throw new Error(`Server did not respond at ${url}`)
}

const viteBin = path.join(ROOT, 'node_modules', '.bin', 'vite')
const hasLocalVite = fs.existsSync(viteBin)
const viteArgs = ['preview', '--outDir', 'dist', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort']
const server = spawn(hasLocalVite ? viteBin : 'npx', hasLocalVite ? viteArgs : ['vite', ...viteArgs], {
  cwd: ROOT,
  detached: true,
  stdio: ['ignore', 'pipe', 'pipe'],
})

try {
  await waitForServer(`http://127.0.0.1:${PORT}/`)

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-gpu-compositing', '--disable-software-rasterizer'],
  })
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } })
  const page = await context.newPage()
  await page.emulateMedia({ media: 'screen' })

  const merged = await PDFDocument.create()

  for (let i = 1; i <= TOTAL_SLIDES; i++) {
    await page.goto(`http://127.0.0.1:${PORT}/${i}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(250)
    const pdfBytes = await page.pdf({
      width: '1280px',
      height: '720px',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    })
    const doc = await PDFDocument.load(pdfBytes)
    const [copied] = await merged.copyPages(doc, [0])
    merged.addPage(copied)
  }

  fs.writeFileSync(OUT_PDF, await merged.save())
  await browser.close()
  console.log(`Exported ${TOTAL_SLIDES}-page PDF: ${OUT_PDF}`)
} finally {
  if (server.pid) {
    try {
      process.kill(-server.pid, 'SIGTERM')
    } catch {
      server.kill('SIGTERM')
    }
  }
}
