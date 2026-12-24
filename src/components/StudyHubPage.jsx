import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import {
  studyBankGroups,
  STUDY_CHUNK_SIZE,
  getStudyBankQuestionCount,
} from '../data/studyBanks'
import { QUESTION_BANK_UPDATED } from '../data/questionBankMeta'
import './StudyPages.css'

function StudyHubPage() {
  return (
    <div className="study-page">
      <SEOHead
        title="題庫分段導讀"
        description="計程車執業登記證法規與全台地理題庫分段導讀，每題含題目與正確答案，適合考前複習。"
        path="/study"
      />
      <header className="study-header">
        <Link to="/" className="back-link">← 返回首頁</Link>
        <h1>題庫分段導讀</h1>
        <p className="study-lead">
          將題庫拆成每頁約 {STUDY_CHUNK_SIZE} 題的導讀頁，含題目與正確答案，方便搜尋引擎與考生瀏覽。
          正式仍以官方題庫與警察／監理機關公告為準。
          題庫更新日期：{QUESTION_BANK_UPDATED}。
        </p>
      </header>

      {studyBankGroups.map((group) => (
        <section key={group.title} className="study-bank-group">
          <h2 className="study-group-title">{group.title}</h2>
          <div className="study-bank-list">
            {group.banks.map((bank) => {
              const total = getStudyBankQuestionCount(bank)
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
        </section>
      ))}

      <section className="study-related">
        <h2>相關學習資源</h2>
        <ul>
          <li><Link to="/practice">開始線上練習</Link></li>
          <li><Link to="/read">題庫完整導讀</Link></li>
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
