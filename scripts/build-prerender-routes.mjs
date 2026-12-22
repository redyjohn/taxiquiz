/**
 * 產生 prerender 用的路由清單（含題庫分段導讀分頁與新文章）
 * 由 prerender.mjs 匯入使用
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { REVIEWED_STUDY_PAGES } from '../src/data/reviewedStudyPages.js'
import { studyBanks, studyBankGroups, STUDY_CHUNK_SIZE, getChunkSlice } from '../src/data/studyBanks.js'
import { splitSourceText } from '../src/utils/explanationFormat.js'
import { normalizeQuestionData } from '../src/utils/normalizeQuestionData.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const BASE_URL = 'https://taiwantaxiquiz.vercel.app'
const CHUNK = STUDY_CHUNK_SIZE

function loadBankQuestions(bank) {
  const file = path.join(root, 'public', bank.path.replace(/^\//, ''))
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'))
  return normalizeQuestionData(raw, bank.path).questions || []
}

function formatCorrect(q) {
  if (!Array.isArray(q.options) || q.correctAnswer == null || !q.options[q.correctAnswer]) {
    return '—'
  }
  return `${String.fromCharCode(65 + q.correctAnswer)}. ${q.options[q.correctAnswer]}`
}

function questionHtml(q) {
  const options = Array.isArray(q.options)
    ? `<ul>${q.options.map((o, i) => `<li>${String.fromCharCode(65 + i)}. ${o}</li>`).join('')}</ul>`
    : ''
  const explanationParts = q.explanation ? splitSourceText(q.explanation) : null
  const explanation = explanationParts
    ? `<div><strong>解析：</strong>${explanationParts.body ? `<p>${explanationParts.body}</p>` : ''}${explanationParts.source ? `<p class="explanation-source">${explanationParts.source}</p>` : ''}</div>`
    : ''
  return `
    <article>
      <h2>第 ${q.id} 題</h2>
      <p>${q.question}</p>
      ${options}
      <p><strong>正確答案：</strong>${formatCorrect(q)}</p>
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

  const groupedLinks = studyBankGroups.map((group) => {
    const cards = group.banks.map((b) => {
      const questions = loadBankQuestions(b)
      const total = questions.length
      const pages = Math.ceil(total / CHUNK)
      const links = Array.from({ length: pages }, (_, i) => {
        const p = i + 1
        const start = i * CHUNK + 1
        const end = Math.min((i + 1) * CHUNK, total)
        return `<a href="/study/${b.id}/${p}">${b.title} 第${p}頁（${start}-${end}）</a>`
      }).join(' · ')
      return `<section><h2>${b.title}</h2><p>${b.description}（共 ${total} 題）</p><p>${links}</p></section>`
    }).join('\n')
    return `<section><h2>${group.title}</h2>${cards}</section>`
  }).join('\n')

  routes.push({
    path: '/study',
    outputPath: 'study/index.html',
    title: '題庫分段導讀 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證法規與全台地理題庫分段導讀，每題含題目與正確答案。',
    content: `
      <h1>題庫分段導讀</h1>
      <p>將題庫拆成每頁約 ${CHUNK} 題的導讀頁，含題目與正確答案，方便搜尋引擎與考生瀏覽。正式仍以官方題庫與警察／監理機關公告為準。</p>
      ${groupedLinks}
      <nav>
        <a href="/practice">題庫練習</a>
        <a href="/read">題庫完整導讀</a>
        <a href="/guide">考照百科</a>
        <a href="/guide/study-with-this-site">如何用本站高效備考</a>
      </nav>
    `,
  })

  for (const bank of studyBanks) {
    const questions = loadBankQuestions(bank)
    const total = questions.length
    const pages = Math.ceil(total / CHUNK)
    for (let p = 1; p <= pages; p++) {
      const start = (p - 1) * CHUNK + 1
      const end = Math.min(p * CHUNK, total)
      const slice = getChunkSlice(questions, p)
      const body = slice.map((q) => questionHtml(q)).join('\n')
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
        ${sub.content.map((p) => {
          const { body, source } = splitSourceText(p)
          return `${body ? `<p>${body}</p>` : ''}${source ? `<p class="explanation-source">${source}</p>` : ''}`
        }).join('\n')}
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
        <p><a href="/guide">返回考照百科中心</a> · <a href="/study">題庫分段導讀</a></p>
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
      <p><a href="/study">題庫分段導讀</a></p>
    `,
  })

  return { routes, articles, studyBanks, BASE_URL }
}

export { studyBanks, CHUNK, BASE_URL }
