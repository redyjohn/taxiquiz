/**
 * 產生 prerender 用的路由清單（含題庫導讀分頁與新文章）
 * 由 prerender.mjs 匯入使用
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { REVIEWED_STUDY_PAGES } from '../src/data/reviewedStudyPages.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const BASE_URL = 'https://taiwantaxiquiz.vercel.app'
const CHUNK = 25

const studyBanks = [
  {
    id: 'regulations-mc',
    title: '法規選擇題',
    description: '計程車執業登記證法規選擇題，含題目與正確答案。',
    file: 'public/data/Regulations/ReguMultChoice.json',
    answerMode: '1-based',
  },
  {
    id: 'regulations-tf',
    title: '法規是非題',
    description: '計程車執業登記證法規是非題，含題目與正確答案。',
    file: 'public/data/Regulations/ReguTuOrFalse.json',
    answerMode: 'boolean',
  },
  {
    id: 'taipei-mc',
    title: '臺北市地理選擇題',
    description: '臺北市計程車地理環境選擇題，含題目與正確答案。',
    file: 'public/data/Geography/MultipleChoice/TaipeiMultiple.json',
    answerMode: '0-based',
  },
  {
    id: 'taichung-mc',
    title: '台中地理選擇題',
    description: '台中地區計程車地理環境選擇題，含題目與正確答案。',
    file: 'public/data/Geography/MultipleChoice/TaichungMultiple.json',
    answerMode: '0-based',
  },
  {
    id: 'taipei-tf',
    title: '臺北市地理是非題',
    description: '臺北市計程車地理環境是非題，含題目與正確答案。',
    file: 'public/data/Geography/TrueOrFalse/TaipeiTF.json',
    answerMode: '0-based',
  },
]

function formatCorrect(q, mode) {
  if (mode === 'boolean') {
    return q.correct_answer ? '是（正確）' : '否（錯誤）'
  }
  if (!Array.isArray(q.options)) return '—'
  let idx
  if (mode === '1-based') {
    idx = typeof q.correct_answer === 'number' ? q.correct_answer - 1 : q.correctAnswer
  } else {
    idx = typeof q.correctAnswer === 'number' ? q.correctAnswer : q.correct_answer
  }
  if (idx == null || !q.options[idx]) return '—'
  return `${String.fromCharCode(65 + idx)}. ${q.options[idx]}`
}

function questionHtml(q, mode) {
  const options = Array.isArray(q.options)
    ? `<ul>${q.options.map((o, i) => `<li>${String.fromCharCode(65 + i)}. ${o}</li>`).join('')}</ul>`
    : ''
  const explanation = q.explanation
    ? `<div><strong>解析：</strong><p>${q.explanation}</p></div>`
    : ''
  return `
    <article>
      <h2>第 ${q.id} 題</h2>
      <p>${q.question}</p>
      ${options}
      <p><strong>正確答案：</strong>${formatCorrect(q, mode)}</p>
      ${explanation}
    </article>
  `
}

function loadArticles() {
  // 動態讀取已建置的 guide 資料不易；改讀原始 JS 過重。用 JSON 快取或直接列 slug。
  // 這裡用 node 匯入 ESM
  return null
}

export async function buildRoutes() {
  const { articles } = await import('../src/data/guideArticles.js')

  const routes = []

  // Study hub
  const bankLinks = studyBanks.map((b) => {
    const data = JSON.parse(fs.readFileSync(path.join(root, b.file), 'utf8'))
    const total = data.questions.length
    const pages = Math.ceil(total / CHUNK)
    const links = Array.from({ length: pages }, (_, i) => {
      const p = i + 1
      const start = i * CHUNK + 1
      const end = Math.min((i + 1) * CHUNK, total)
      return `<a href="/study/${b.id}/${p}">${b.title} 第${p}頁（${start}-${end}）</a>`
    }).join(' · ')
    return `<section><h2>${b.title}</h2><p>${b.description}（共 ${total} 題）</p><p>${links}</p></section>`
  }).join('\n')

  routes.push({
    path: '/study',
    outputPath: 'study/index.html',
    title: '題庫導讀專區 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證法規與地理題庫導讀專區，每題含題目與正確答案。',
    content: `
      <h1>題庫導讀專區</h1>
      <p>將題庫拆成每頁約 ${CHUNK} 題的導讀頁，含題目與正確答案，方便搜尋引擎與考生瀏覽。正式仍以官方題庫與警察／監理機關公告為準。</p>
      ${bankLinks}
      <nav>
        <a href="/practice">題庫練習</a>
        <a href="/guide">考照百科</a>
        <a href="/guide/study-with-this-site">如何用本站高效備考</a>
      </nav>
    `,
  })

  for (const bank of studyBanks) {
    const data = JSON.parse(fs.readFileSync(path.join(root, bank.file), 'utf8'))
    const total = data.questions.length
    const pages = Math.ceil(total / CHUNK)
    for (let p = 1; p <= pages; p++) {
      const start = (p - 1) * CHUNK + 1
      const end = Math.min(p * CHUNK, total)
      const slice = data.questions.filter((q) => q.id >= start && q.id <= end)
      const body = slice.map((q) => questionHtml(q, bank.answerMode)).join('\n')
      routes.push({
        path: `/study/${bank.id}/${p}`,
        outputPath: `study/${bank.id}/${p}/index.html`,
        title: `${bank.title}（第 ${p} 頁） - 計程車執業登記證題庫練習`,
        description: `${bank.description} 第 ${start}-${end} 題。`,
        noIndex: !REVIEWED_STUDY_PAGES.includes(`${bank.id}/${p}`),
        content: `
          <h1>${bank.title}</h1>
          <p>第 ${p} / ${pages} 頁（題號 ${start}-${end}）。本頁列出題目與正確答案，正式以官方題庫為準。</p>
          ${body}
          <nav>
            ${p > 1 ? `<a href="/study/${bank.id}/${p - 1}">上一頁</a>` : ''}
            <a href="/study">目錄</a>
            ${p < pages ? `<a href="/study/${bank.id}/${p + 1}">下一頁</a>` : ''}
          </nav>
        `,
      })
    }
  }

  // Articles
  for (const article of articles) {
    const sections = article.sections.map((sec) => {
      const subs = sec.subsections.map((sub) => `
        <h3>${sub.h3}</h3>
        ${sub.content.map((p) => `<p>${p}</p>`).join('\n')}
      `).join('\n')
      return `<section><h2>${sec.h2}</h2>${subs}</section>`
    }).join('\n')

    routes.push({
      path: `/guide/${article.slug}`,
      outputPath: `guide/${article.slug}/index.html`,
      title: `${article.title} - 計程車執業登記證題庫練習`,
      description: article.excerpt,
      content: `
        <h1>${article.title}</h1>
        <p>最後更新：${article.lastUpdated}</p>
        ${sections}
        <p><a href="/guide">返回考照百科中心</a> · <a href="/study">題庫導讀專區</a></p>
      `,
    })
  }

  routes.push({
    path: '/guide',
    outputPath: 'guide/index.html',
    title: '考照百科中心 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證考照百科中心，提供考試相關資訊、準備技巧與產業分析文章。',
    content: `
      <h1>考照百科中心</h1>
      <p>文章內容由站長整理撰寫，並定期更新。</p>
      <ul>
        ${articles.map((a) => `<li><a href="/guide/${a.slug}">${a.title}</a> — ${a.excerpt}</li>`).join('\n')}
      </ul>
      <p><a href="/study">題庫導讀專區</a></p>
    `,
  })

  return { routes, articles, studyBanks, BASE_URL }
}

export { studyBanks, CHUNK, BASE_URL }
