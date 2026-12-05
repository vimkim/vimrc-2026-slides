import { spawn } from 'node:child_process'
import fs from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import { createRequire } from 'node:module'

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
const VERIFY_DIR = path.join(ROOT, '.verify')
const PORT = Number(process.env.VERIFY_PORT) || await findFreePort()
const TOTAL_SLIDES = 29

fs.mkdirSync(VERIFY_DIR, { recursive: true })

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
  await waitForServer(`http://127.0.0.1:${PORT}/1`)

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-gpu-compositing', '--disable-software-rasterizer'],
  })
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } })
  const page = await context.newPage()

  const pageErrors = []
  const consoleErrors = []

  page.on('pageerror', err => {
    if (!err.message.includes('Wake Lock')) pageErrors.push(err.message)
  })
  page.on('console', msg => {
    if (msg.type() === 'error') {
      const txt = msg.text()
      if (!txt.includes('/media/')) consoleErrors.push(txt)
    }
  })

  const report = []
  for (let i = 1; i <= TOTAL_SLIDES; i++) {
    await page.goto(`http://127.0.0.1:${PORT}/${i}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(350)

    const metrics = await page.evaluate((slideNum) => {
      const activePage =
        document.querySelector(`.slidev-page-${slideNum}`) ||
        Array.from(document.querySelectorAll('.slidev-layout')).find(el => {
          const r = el.getBoundingClientRect()
          return r.width > 0 && r.height > 0
        }) ||
        document.body

      const imgs = Array.from(activePage.querySelectorAll('img'))
      const brokenRequiredImgs = imgs
        .filter(img => img.dataset.optionalMedia !== 'true')
        .filter(img => !img.complete || img.naturalWidth === 0)
        .map(img => img.getAttribute('src'))

      const layoutEl = activePage.classList.contains('slidev-layout')
        ? activePage
        : (activePage.querySelector('.slidev-layout') || activePage)
      const rect = layoutEl.getBoundingClientRect()
      const overflowY = layoutEl.scrollHeight - layoutEl.clientHeight
      const overflowX = layoutEl.scrollWidth - layoutEl.clientWidth

      return {
        brokenRequiredImgs,
        scrollHeight: layoutEl.scrollHeight,
        clientHeight: layoutEl.clientHeight,
        overflowY,
        overflowX,
        rectHeight: Math.round(rect.height),
      }
    }, i)

    const outPath = path.join(VERIFY_DIR, `slide-${String(i).padStart(2, '0')}.png`)
    await page.screenshot({ path: outPath })
    report.push({ slide: i, ...metrics })
  }

  await browser.close()

  console.log(JSON.stringify({ pageErrors, consoleErrors, report }, null, 2))

  const hasFailure =
    pageErrors.length > 0 ||
    consoleErrors.length > 0 ||
    report.some(r => r.brokenRequiredImgs.length > 0 || r.overflowY > 4 || r.overflowX > 4)

  if (hasFailure) process.exitCode = 1
} finally {
  if (server.pid) {
    try {
      process.kill(-server.pid, 'SIGTERM')
    } catch {
      server.kill('SIGTERM')
    }
  }
}
