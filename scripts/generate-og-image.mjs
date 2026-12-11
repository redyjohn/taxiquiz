import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.resolve(__dirname, '../public')

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0f0f23"/>
      <stop offset="50%" style="stop-color:#1a1a2e"/>
      <stop offset="100%" style="stop-color:#16213e"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  
  <!-- Decorative elements -->
  <circle cx="100" cy="100" r="150" fill="#FFB800" opacity="0.05"/>
  <circle cx="1100" cy="530" r="200" fill="#00D4FF" opacity="0.05"/>
  
  <!-- Taxi icon -->
  <text x="600" y="200" font-family="Arial, sans-serif" font-size="120" text-anchor="middle">🚕</text>
  
  <!-- Main title -->
  <text x="600" y="340" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="#FFB800" text-anchor="middle">計程車執業登記證</text>
  
  <!-- Subtitle -->
  <text x="600" y="420" font-family="Arial, sans-serif" font-size="48" fill="#e0e0e0" text-anchor="middle">題庫練習系統</text>
  
  <!-- Year badge -->
  <rect x="470" y="470" width="260" height="50" rx="25" fill="#00D4FF" opacity="0.2"/>
  <text x="600" y="505" font-family="Arial, sans-serif" font-size="28" fill="#00D4FF" text-anchor="middle">2026 最新版題庫</text>
  
  <!-- Bottom text -->
  <text x="600" y="590" font-family="Arial, sans-serif" font-size="24" fill="#888888" text-anchor="middle">全台 22 縣市地理與法規模擬測驗</text>
</svg>`

async function generateOgImage() {
  console.log('Generating OG image...')
  
  const svgBuffer = Buffer.from(svgContent)
  
  await sharp(svgBuffer)
    .resize(1200, 630)
    .png()
    .toFile(path.join(publicDir, 'og-image.png'))
  
  console.log('OG image generated successfully!')
}

generateOgImage().catch(console.error)
