import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import { studyBanks, STUDY_CHUNK_SIZE } from '../data/studyBanks'
import './StudyPages.css'

// 題數對應（與 JSON 同步；建置時由 prerender 再驗證）
const QUESTION_COUNTS = {
  'regulations-mc': 293,
  'regulations-tf': 284,
  'taipei-mc': 88,
  'taichung-mc': 201,
  'taipei-tf': 90,
}

function StudyHubPage() {
  return (
    <div className="study-page">
      <SEOHead
        title="題庫解析專區"
        description="計程車執業登記證法規與地理題庫解析專區，每題含正確答案與學習解析，適合考前複習。"
        path="/study"
      />
      <header className="study-header">
        <Link to="/" className="back-link">← 返回首頁</Link>
        <h1>題庫解析專區</h1>
        <p className="study-lead">
          將題庫拆成每頁約 {STUDY_CHUNK_SIZE} 題的導讀頁，含題目、正確答案與解析，方便搜尋引擎與考生瀏覽。
          解析由本站整理供學習參考，正式仍以官方題庫與警察／監理機關公告為準。
        </p>
      </header>

      <div className="study-bank-list">
        {studyBanks.map((bank) => {
          const total = QUESTION_COUNTS[bank.id] || 0
          const pages = Math.ceil(total / STUDY_CHUNK_SIZE)
          return (
            <section key={bank.id} className="study-bank-card">
              <h2>{bank.title}</h2>
              <p>{bank.description}（共 {total} 題，分 {pages} 頁）</p>
              <div className="study-chunk-links">
                {Array.from({ length: pages }, (_, i) => {
                  const page = i + 1
                  const start = i * STUDY_CHUNK_SIZE + 1
                  const end = Math.min((i + 1) * STUDY_CHUNK_SIZE, total)
                  return (
                    <Link
                      key={page}
                      to={`/study/${bank.id}/${page}`}
                      className="study-chunk-link"
                    >
                      第 {page} 頁（{start}-{end}）
                    </Link>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      <section className="study-related">
        <h2>相關學習資源</h2>
        <ul>
          <li><Link to="/practice">開始線上練習</Link></li>
          <li><Link to="/guide">考照百科中心</Link></li>
          <li><Link to="/guide/study-with-this-site">如何用本站高效備考</Link></li>
          <li><Link to="/guide/common-traps">常見錯題陷阱</Link></li>
          <li><Link to="/notebook">我的錯題本</Link></li>
          <li><Link to="/progress">練習進度統計</Link></li>
        </ul>
      </section>
    </div>
  )
}

export default StudyHubPage
