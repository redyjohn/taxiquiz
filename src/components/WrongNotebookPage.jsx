import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import { getWrongNotebook, removeWrongQuestion, clearWrongNotebook } from '../utils/studyProgress'
import ExplanationBody from './ExplanationBody'
import './StudyPages.css'

function WrongNotebookPage() {
  const [items, setItems] = useState([])

  useEffect(() => {
    setItems(getWrongNotebook())
  }, [])

  const refresh = () => setItems(getWrongNotebook())

  return (
    <div className="study-page">
      <SEOHead
        title="我的錯題本"
        description="本機儲存的計程車執業登記證錯題本，方便複習容易答錯的題目。"
        path="/notebook"
        noIndex
      />
      <header className="study-header">
        <Link to="/" className="back-link">← 返回首頁</Link>
        <h1>我的錯題本</h1>
        <p className="study-lead">
          錯題會保存在您的瀏覽器（localStorage），不會上傳到伺服器。清除瀏覽資料會一併消失。
        </p>
        {items.length > 0 && (
          <button
            type="button"
            className="study-clear-btn"
            onClick={() => {
              clearWrongNotebook()
              refresh()
            }}
          >
            清空錯題本
          </button>
        )}
      </header>

      {items.length === 0 ? (
        <p className="study-status">目前沒有錯題。完成練習後，答錯的題目會自動出現在這裡。</p>
      ) : (
        <div className="study-questions">
          {items.map((item) => (
            <article key={item.key} className="study-question-card">
              <h2>
                {item.category}
                {item.region ? ` · ${item.region}` : ''} · {item.type} · 題號 {item.id}
              </h2>
              <p className="study-q-text">{item.question}</p>
              {item.options && (
                <ul className="study-options">
                  {item.options.map((opt, idx) => (
                    <li key={idx} className={idx === item.correctAnswer ? 'correct' : ''}>
                      {String.fromCharCode(65 + idx)}. {opt}
                    </li>
                  ))}
                </ul>
              )}
              {item.explanation && (
                <div className="study-explanation">
                  <strong>解析：</strong>
                  <ExplanationBody text={item.explanation} />
                </div>
              )}
              <button
                type="button"
                className="study-clear-btn"
                onClick={() => {
                  removeWrongQuestion(item.key)
                  refresh()
                }}
              >
                已學會，移出錯題本
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default WrongNotebookPage
