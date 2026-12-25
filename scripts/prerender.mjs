import fs from 'fs'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { buildRoutes, BASE_URL } from './build-prerender-routes.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
const templatePath = path.join(distDir, 'index.html')
const ssrEntryPath = path.join(distDir, 'server', 'entry-server.js')

const SSR_PATHS = new Set(['/', '/about', '/privacy', '/terms', '/contact', '/guide'])

function shouldRenderWithReact(routePath) {
  return SSR_PATHS.has(routePath) || routePath.startsWith('/guide/')
}

const staticRoutes = [
  {
    path: '/',
    outputPath: 'index.html',
    title: '計程車執業登記證題庫練習 - 2026 最新全台地理與法規模擬測驗',
    description: '2026 計程車執業登記證題庫練習，提供法規與地理題庫、題目與正確答案導讀、模擬測驗與考照百科，免費線上練習。',
    content: `
      <h1>計程車執業登記證題庫練習</h1>
      <p>2026 最新全台地理與法規模擬測驗</p>
      <p>本站提供法規／地理題庫練習、計時模考、錯題本，以及可索引的題庫分段導讀與考照百科文章。</p>
      <nav>
        <a href="/practice">題庫練習</a>
        <a href="/study">題庫分段導讀</a>
        <a href="/guide">考照百科中心</a>
        <a href="/about">關於我們</a>
      </nav>
    `,
  },
  {
    path: '/about',
    outputPath: 'about/index.html',
    title: '關於我們 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證題庫練習平台簡介：站長「考照達人」、題庫來源與內容更新方式。',
    content: `
      <h1>關於我們</h1>
      <h2>計程車執業登記證題庫練習平台</h2>
      <p>本平台是專為計程車執業登記證考試設計的免費題庫練習與考照資訊網站。</p>
      <h2>站長簡介：考照達人</h2>
      <p>站長以「考照達人」自居，長年累積多項證照考試經驗，把備考方法整理成免費題庫分享給考生。</p>
      <ul>
        <li>台灣神秘客服務稽核管理協會 – CSIM服務稽核管理師</li>
        <li>法約爾國際認證機構 – CSIM服務稽核管理師</li>
        <li>台灣永續旅行協會 – 國際永續旅遊標準及管理人才結業</li>
        <li>SGS – ISO14064-1:2018內部稽核員</li>
        <li>考試院 – 外語領隊證（英語）</li>
        <li>考試院 – 華語導遊證</li>
        <li>中華民國產物保險商業同業公會 – 人身保險業務員</li>
        <li>中華民國產物保險商業同業公會 – 財產保險業務員</li>
        <li>教育部國民及學前教育署 – 全民國防與反毒教育專業講師</li>
        <li>全方位探索顧問公司 – 探索體驗教育引導員</li>
      </ul>
      <h2>題庫來源</h2>
      <p>題目主要整理自內政部警政署計程車駕駛人服務網及各地警察局公開題庫；本站提供題目與正確答案供練習參考。</p>
      <p>聯絡：<a href="mailto:redyjohn1008@gmail.com">redyjohn1008@gmail.com</a></p>
    `,
  },
  {
    path: '/privacy',
    outputPath: 'privacy/index.html',
    title: '隱私權聲明 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證題庫練習平台隱私權聲明，說明 Cookie、Google AdSense 廣告與 Google Analytics 資料使用。',
    content: `
      <h1>隱私權聲明</h1>
      <p>最後更新：2026年12月</p>
      <h2>Cookie 與 Google AdSense</h2>
      <p>本平台可能使用 Cookie，並使用 Google AdSense 投放廣告；Google 可能使用 Cookie 提供相關廣告。您可於 Google 廣告設定管理偏好。</p>
      <h2>Google Analytics（GA4）</h2>
      <p>本平台使用 Google Analytics 4（GA4）收集匿名化的流量與使用統計資料，以改善網站內容與使用者體驗。我們不會透過 GA4 收集任何可識別個人身分的資料。</p>
      <p>聯絡：<a href="mailto:redyjohn1008@gmail.com">redyjohn1008@gmail.com</a></p>
    `,
  },
  {
    path: '/contact',
    outputPath: 'contact/index.html',
    title: '聯絡我們 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證題庫練習平台聯絡方式。',
    content: `
      <h1>聯絡我們</h1>
      <p>題庫錯誤回報、功能建議或合作洽談，請來信：
      <a href="mailto:redyjohn1008@gmail.com">redyjohn1008@gmail.com</a></p>
    `,
  },
  {
    path: '/terms',
    outputPath: 'terms/index.html',
    title: '使用條款 - 計程車執業登記證題庫練習',
    description: '使用條款、非官方網站聲明與題庫來源說明。',
    content: `
      <h1>使用條款</h1>
      <p>本平台並非政府官方網站。題庫來源為警政署及各縣市警察局公開題庫，僅供練習參考。</p>
    `,
  },
  {
    path: '/practice',
    outputPath: 'practice/index.html',
    title: '題庫練習 - 計程車執業登記證題庫練習',
    description: '選擇計程車執業登記證法規或地理題庫範圍，開始分段練習或計時模考。',
    content: `
      <h1>計程車執業登記證題庫練習</h1>
      <p>本頁提供法規與地理題庫的線上練習。先選擇類別，再依考區、縣市、題型與題號範圍開始作答；也可直接進行法規 50 題計時模考。</p>
      <h2>可以練習的內容</h2>
      <ul>
        <li>法規選擇題與是非題：涵蓋執業相關交通法令與計程車管理規定。</li>
        <li>地理選擇題與是非題：依報考考區選擇縣市後練習地方街道、機關與地標。</li>
        <li>計時模考：依正式測驗節奏抽題，方便檢查答題速度與正確率。</li>
      </ul>
      <h2>建議練習方式</h2>
      <p>第一次使用可先從法規題開始，熟悉題型後再練報考縣市的地理題。若想先閱讀題目與正確答案，可前往 <a href="/study">題庫分段導讀</a>；考照流程與資格說明請見 <a href="/guide">考照百科中心</a>。</p>
      <p><a href="/study">前往題庫分段導讀</a> · <a href="/guide">前往考照百科中心</a></p>
    `,
  },
  {
    path: '/read',
    outputPath: 'read/index.html',
    title: '題庫完整導讀 - 計程車執業登記證題庫練習',
    description: '瀏覽完整題庫題目與答案。法規題若有解析，會列在正確答案後方。',
    noIndex: true,
    content: `<h1>題庫完整導讀</h1><p>可一次瀏覽完整題庫。若想分頁閱讀，請改用<a href="/study">題庫分段導讀</a>。</p>`,
  },
  {
    path: '/notebook',
    outputPath: 'notebook/index.html',
    title: '我的錯題本 - 計程車執業登記證題庫練習',
    description: '本機錯題本。',
    noIndex: true,
    content: `<h1>我的錯題本</h1><p>錯題保存在瀏覽器本機。請使用支援 JavaScript 的瀏覽器開啟本頁。</p>`,
  },
  {
    path: '/progress',
    outputPath: 'progress/index.html',
    title: '練習進度統計 - 計程車執業登記證題庫練習',
    description: '本機練習進度。',
    noIndex: true,
    content: `<h1>練習進度統計</h1><p>統計資料保存在瀏覽器本機。</p>`,
  },
  {
    path: '/nonexistent-page-for-404',
    outputPath: '404.html',
    title: '找不到頁面 - 計程車執業登記證題庫練習',
    description: '抱歉，您要找的頁面不存在或已被移除。',
    noIndex: true,
    content: `
      <h1>404 - 找不到此頁面</h1>
      <p>抱歉，您要找的頁面不存在或已被移除。</p>
      <nav>
        <a href="/">首頁</a>
        <a href="/study">題庫分段導讀</a>
        <a href="/guide">考照百科</a>
        <a href="/contact">聯絡我們</a>
      </nav>
    `,
  },
]

function getCanonicalUrl(route) {
  if (route.path === '/nonexistent-page-for-404') return ''
  return `${BASE_URL}${route.path === '/' ? '' : route.path}`
}

function escapeHtmlAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
}

function applyRouteMeta(html, route) {
  const canonicalUrl = getCanonicalUrl(route)
  const title = escapeHtmlAttr(route.title)
  const description = escapeHtmlAttr(route.description)

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)

  if (/<meta\s+name=["']description["'][^>]*>/i.test(html)) {
    html = html.replace(
      /<meta\s+name=["']description["'][^>]*>/i,
      `<meta name="description" content="${description}" data-rh="true" />`
    )
  } else {
    html = html.replace('</head>', `    <meta name="description" content="${description}" data-rh="true" />\n  </head>`)
  }

  if (canonicalUrl) {
    if (/<link\s+rel=["']canonical["'][^>]*>/i.test(html)) {
      html = html.replace(
        /<link\s+rel=["']canonical["'][^>]*>/i,
        `<link rel="canonical" href="${canonicalUrl}" data-rh="true" />`
      )
    } else {
      html = html.replace('</head>', `    <link rel="canonical" href="${canonicalUrl}" data-rh="true" />\n  </head>`)
    }
  } else {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>\s*/i, '')
  }

  const ogReplacements = [
    ['og:title', title],
    ['og:description', description],
    ['og:url', canonicalUrl || BASE_URL],
    ['og:image', `${BASE_URL}/og-image.png`],
    ['og:type', 'website'],
  ]

  for (const [property, content] of ogReplacements) {
    const re = new RegExp(`<meta\\s+property=["']${property}["'][^>]*>`, 'i')
    const tag = `<meta property="${property}" content="${content}" />`
    if (re.test(html)) html = html.replace(re, tag)
    else html = html.replace('</head>', `    ${tag}\n  </head>`)
  }

  const robotsTag = route.noIndex
    ? '<meta name="robots" content="noindex, follow" data-rh="true" />'
    : '<meta name="robots" content="index, follow" data-rh="true" />'
  if (/<meta\s+name=["']robots["'][^>]*>/i.test(html)) {
    html = html.replace(/<meta\s+name=["']robots["'][^>]*>/i, robotsTag)
  } else {
    html = html.replace('</head>', `    ${robotsTag}\n  </head>`)
  }

  return html
}

function writeRoute(template, route, renderApp) {
  let html = applyRouteMeta(template, route)
  const ssrContent = shouldRenderWithReact(route.path)
    ? `<div id="root">${renderApp(route.path)}</div>`
    : `
      <div id="root">
        <div class="App">
          <div class="ssr-content" style="max-width: 900px; margin: 0 auto; padding: 2rem; font-family: system-ui, sans-serif; line-height: 1.7;">
            ${route.content}
          </div>
        </div>
      </div>
    `.trim()
  html = html.replace('<div id="root"></div>', ssrContent)

  const outputPath = path.join(distDir, route.outputPath)
  fs.mkdirSync(path.dirname(outputPath), { recursive: true })
  fs.writeFileSync(outputPath, html)
  console.log(`  Wrote ${outputPath}`)
}

function writeSitemap(dynamicRoutes) {
  const indexable = [...staticRoutes, ...dynamicRoutes].filter(
    (r) => !r.noIndex && r.path !== '/nonexistent-page-for-404'
  )
  const urls = indexable
    .map((r) => {
      const loc = `${BASE_URL}${r.path === '/' ? '' : r.path}`
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>2026-12-17</lastmod>\n    <changefreq>weekly</changefreq>\n  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml)
  fs.writeFileSync(path.join(__dirname, '../public/sitemap.xml'), xml)
  console.log(`Sitemap written with ${indexable.length} URLs`)
}

async function prerender() {
  console.log('Starting static prerender...')
  if (!fs.existsSync(templatePath)) {
    console.error('Template not found at', templatePath)
    process.exit(1)
  }

  if (!fs.existsSync(ssrEntryPath)) {
    console.error('SSR bundle not found at', ssrEntryPath)
    process.exit(1)
  }

  const { render } = await import(pathToFileURL(ssrEntryPath).href)
  const template = fs.readFileSync(templatePath, 'utf-8')
  const { routes: dynamicRoutes } = await buildRoutes()

  for (const route of staticRoutes) {
    console.log(`Prerendering ${route.path}...`)
    writeRoute(template, route, render)
  }

  for (const route of dynamicRoutes) {
    console.log(`Prerendering ${route.path}...`)
    writeRoute(template, route, render)
  }

  writeSitemap(dynamicRoutes)
  console.log('Prerender complete!')
}

prerender().catch((err) => {
  console.error(err)
  process.exit(1)
})
