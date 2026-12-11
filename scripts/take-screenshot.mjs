import { chromium } from 'playwright'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const artifactsDir = '/opt/cursor/artifacts'

if (!fs.existsSync(artifactsDir)) {
  fs.mkdirSync(artifactsDir, { recursive: true })
}

async function takeScreenshots() {
  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 }
  })
  const page = await context.newPage()

  console.log('Taking homepage screenshot...')
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  await page.screenshot({ 
    path: path.join(artifactsDir, 'homepage.png'),
    fullPage: false
  })
  console.log('Homepage screenshot saved')

  console.log('Taking about page screenshot...')
  await page.goto('http://localhost:4173/about', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await page.screenshot({ 
    path: path.join(artifactsDir, 'about-page.png'),
    fullPage: false
  })
  console.log('About page screenshot saved')

  console.log('Taking guide page screenshot...')
  await page.goto('http://localhost:4173/guide', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await page.screenshot({ 
    path: path.join(artifactsDir, 'guide-page.png'),
    fullPage: false
  })
  console.log('Guide page screenshot saved')

  console.log('Taking 404 page screenshot...')
  await page.goto('http://localhost:4173/nonexistent-page-xyz', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await page.screenshot({ 
    path: path.join(artifactsDir, '404-page.png'),
    fullPage: false
  })
  console.log('404 page screenshot saved')

  await browser.close()
  console.log('All screenshots complete!')
}

takeScreenshots().catch(console.error)
