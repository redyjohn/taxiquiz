import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import './NotFoundPage.css'

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <SEOHead 
        title="找不到頁面"
        description="抱歉，您要找的頁面不存在或已被移除。"
        noIndex={true}
      />
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1>找不到此頁面</h1>
        <p>抱歉，您要找的頁面不存在或已被移除。</p>
        <div className="not-found-actions">
          <Link to="/" className="home-button ui-btn ui-btn-primary">
            返回首頁
          </Link>
          <Link to="/guide" className="guide-button ui-btn ui-btn-secondary">
            瀏覽考照百科
          </Link>
        </div>
        <div className="helpful-links">
          <h2>您可能想找的內容：</h2>
          <ul>
            <li><Link to="/practice">題庫練習</Link> - 開始線上測驗</li>
            <li><Link to="/guide">考照百科</Link> - 考試資訊與準備技巧</li>
            <li><Link to="/about">關於我們</Link> - 了解本平台</li>
            <li><Link to="/contact">聯絡我們</Link> - 回報問題或建議</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
