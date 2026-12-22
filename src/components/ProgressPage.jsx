import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import { getProgressStats, clearProgressStats } from '../utils/studyProgress'
import './StudyPages.css'

function ProgressPage() {
  const [stats, setStats] = useState({ sessions: [], totals: { answered: 0, correct: 0 } })

  useEffect(() => {
    setStats(getProgressStats())
  }, [])

  const accuracy = stats.totals.answered
    ? Math.round((stats.totals.correct / stats.totals.answered) * 100)
    : 0

  return (
    <div className="study-page">
      <SEOHead
        title="練習進度統計"
        description="本機儲存的計程車執業登記證練習進度與正確率統計。"
        path="/progress"
        noIndex
      />
      <header className="study-header">
        <Link to="/" className="back-link">← 返回首頁</Link>
        <h1>練習進度統計</h1>
        <p className="study-lead">
          統計資料僅存在您的裝置上。累計答題 {stats.totals.answered} 題，正確率約 {accuracy}%。
        </p>
        {stats.sessions.length > 0 && (
          <button
            type="button"
            className="study-clear-btn"
            onClick={() => {
              clearProgressStats()
              setStats(getProgressStats())
            }}
          >
            清除統計
          </button>
        )}
      </header>

      {stats.sessions.length === 0 ? (
        <p className="study-status">尚無練習紀錄。完成一回合測驗後會顯示在這裡。</p>
      ) : (
        <div className="study-questions">
          {stats.sessions.map((s, idx) => (
            <article key={`${s.at}-${idx}`} className="study-question-card">
              <h2>
                {s.category} · {s.type}
                {s.region ? ` · ${s.region}` : ''}
                {s.timed ? ' · 計時模考' : ''}
              </h2>
              <p className="study-q-text">
                {new Date(s.at).toLocaleString('zh-TW')} — 得分 {s.score} 分（{s.correct}/{s.total}）
              </p>
            </article>
          ))}
        </div>
      )}

      <section className="study-related">
        <h2>繼續練習</h2>
        <ul>
          <li><Link to="/practice">題庫練習</Link></li>
          <li><Link to="/notebook">我的錯題本</Link></li>
          <li><Link to="/study">題庫導讀專區</Link></li>
        </ul>
      </section>
    </div>
  )
}

export default ProgressPage
