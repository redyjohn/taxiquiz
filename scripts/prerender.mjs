import puppeteer from 'puppeteer'
import { spawn } from 'child_process'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')

const routes = [
  { path: '/', name: 'index' },
  { path: '/about', name: 'about' },
  { path: '/privacy', name: 'privacy' },
  { path: '/contact', name: 'contact' },
  { path: '/terms', name: 'terms' },
  { path: '/guide', name: 'guide' },
  { path: '/guide/how-to-pass', name: 'guide-how-to-pass' },
  { path: '/guide/driver-qualifications', name: 'guide-driver-qualifications' },
  { path: '/guide/professional-license', name: 'guide-professional-license' },
  { path: '/guide/business-registration', name: 'guide-business-registration' },
  { path: '/guide/income-analysis', name: 'guide-income-analysis' },
  { path: '/guide/uber-comparison', name: 'guide-uber-comparison' },
  { path: '/nonexistent-page-for-404', name: '404', outputPath: '404.html' },
]

function startServer() {
  return new Promise((resolve, reject) => {
    const server = spawn('npx', ['vite', 'preview', '--port', '4173'], {
      cwd: path.resolve(__dirname, '..'),
      stdio: ['pipe', 'pipe', 'pipe']
    })

    let started = false
    
    server.stdout.on('data', (data) => {
      const output = data.toString()
      console.log('Server:', output)
      if (output.includes('Local:') && !started) {
        started = true
        setTimeout(() => resolve(server), 1000)
      }
    })

    server.stderr.on('data', (data) => {
      console.error('Server error:', data.toString())
    })

    server.on('error', reject)
    
    setTimeout(() => {
      if (!started) {
        started = true
        resolve(server)
      }
    }, 5000)
  })
}

async function prerender() {
  console.log('Starting prerender...')

  const server = await startServer()
  console.log('Preview server started')

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  })

  for (const route of routes) {
    console.log(`Prerendering ${route.path}...`)
    const page = await browser.newPage()
    
    try {
      await page.goto(`http://localhost:4173${route.path}`, {
        waitUntil: 'networkidle0',
        timeout: 30000
      })

      await page.waitForSelector('#root', { timeout: 10000 })
      
      await page.waitForFunction(
        () => {
          const root = document.getElementById('root')
          return root && root.innerHTML && root.innerHTML.length > 100
        },
        { timeout: 10000 }
      )

      await new Promise(r => setTimeout(r, 500))

      let html = await page.content()
      
      html = html.replace(
        /<script type="module" src="\/src\/main\.jsx"><\/script>/g,
        ''
      )
      
      let filePath
      if (route.outputPath) {
        filePath = path.join(distDir, route.outputPath)
      } else if (route.path === '/') {
        filePath = path.join(distDir, 'index.html')
      } else {
        filePath = path.join(distDir, route.path.slice(1), 'index.html')
      }
      
      const fileDir = path.dirname(filePath)
      if (!fs.existsSync(fileDir)) {
        fs.mkdirSync(fileDir, { recursive: true })
      }

      fs.writeFileSync(filePath, html)
      console.log(`  Wrote ${filePath}`)
    } catch (err) {
      console.error(`  Error prerendering ${route.path}:`, err.message)
    } finally {
      await page.close()
    }
  }

  await browser.close()
  server.kill()
  console.log('Prerender complete!')
}

prerender().catch((err) => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
