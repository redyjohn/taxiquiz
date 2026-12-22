import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SEOHead from './SEOHead'
import { getStudyBank, STUDY_CHUNK_SIZE, getChunkRange, getChunkSlice } from '../data/studyBanks'
import { REVIEWED_STUDY_PAGES } from '../data/reviewedStudyPages'
import { loadQuestionBank } from '../utils/questionLoader'
import ExplanationBody from './ExplanationBody'
import './StudyPages.css'

function formatAnswer(q) {
  if (!q.options || q.correctAnswer === undefined) return '—'
  const letter = String.fromCharCode(65 + q.correctAnswer)
  return `${letter}. ${q.options[q.correctAnswer]}`
}

function StudyChunkPage() {
  const { bankId, page } = useParams()
  const bank = getStudyBank(bankId)
  const pageNum = Math.max(1, parseInt(page, 10) || 1)
  const [questions, setQuestions] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!bank) {
        setError('找不到此題庫')
        setLoading(false)
        return
      }
      try {
        setLoading(true)
        const data = await loadQuestionBank(bank.path)
        if (cancelled) return
        const all = data.questions || []
        setTotal(all.length)
        setQuestions(getChunkSlice(all, pageNum))
        setError(null)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [bank, pageNum])

  if (!bank) {
    return (
      <div className="study-page">
        <SEOHead title="找不到題庫" noIndex />
        <p>找不到此題庫。<Link to="/study">返回題庫分段導讀</Link></p>
      </div>
    )
  }

  const totalPages = Math.max(1, Math.ceil(total / STUDY_CHUNK_SIZE))
  const { start, end } = getChunkRange(pageNum, total || 1)
  const firstId = questions[0]?.id
  const lastId = questions[questions.length - 1]?.id
  const title = `${bank.title}（第 ${pageNum} 頁）`
  const description = `${bank.description} 第 ${start}-${end} 題，含題目與正確答案。`
  const noIndex = !REVIEWED_STUDY_PAGES.includes(`${bank.id}/${pageNum}`)

  return (
    <div className="study-page">
      <SEOHead
        title={title}
        description={description}
        path={`/study/${bank.id}/${pageNum}`}
        noIndex={noIndex}
      />
      <header className="study-header">
        <Link to="/study" className="back-link">← 返回題庫分段導讀</Link>
        <h1>{bank.title}</h1>
        <p className="study-lead">
          第 {pageNum} / {totalPages || '…'} 頁
          {firstId != null && lastId != null ? `（題號 ${firstId}-${lastId}）` : ''}
        </p>
        <p className="study-disclaimer">
          本頁列出題目與正確答案；已核對的題目另附解析。正式以官方題庫與警察／監理機關公告為準。
        </p>
      </header>

      {loading && <p className="study-status">載入題目中…</p>}
      {error && <p className="study-status error">載入失敗：{error}</p>}

      {!loading && !error && (
        <div className="study-questions">
          {questions.map((q) => (
            <article key={q.id} className="study-question-card" id={`q-${q.id}`}>
              <h2>第 {q.id} 題</h2>
              <p className="study-q-text">{q.question}</p>
              {q.options && (
                <ul className="study-options">
                  {q.options.map((opt, idx) => (
                    <li
                      key={idx}
                      className={idx === q.correctAnswer ? 'correct' : ''}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </li>
                  ))}
                </ul>
              )}
              <p className="study-answer"><strong>正確答案：</strong>{formatAnswer(q)}</p>
              {q.explanation && (
                <div className="study-explanation">
                  <strong>解析：</strong>
                  <ExplanationBody text={q.explanation} />
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <nav className="study-pagination">
        {pageNum > 1 && (
          <Link to={`/study/${bank.id}/${pageNum - 1}`}>← 上一頁</Link>
        )}
        <Link to="/study">目錄</Link>
        {pageNum < totalPages && (
          <Link to={`/study/${bank.id}/${pageNum + 1}`}>下一頁 →</Link>
        )}
      </nav>
    </div>
  )
}

export default StudyChunkPage
