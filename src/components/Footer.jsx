import { Link } from 'react-router-dom'
import { QUESTION_BANK_UPDATED } from '../data/questionBankMeta'
import './Footer.css'

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-links">
          <Link to="/study">題庫分段導讀</Link>
          <span className="separator">|</span>
          <Link to="/guide">考照百科</Link>
          <span className="separator">|</span>
          <Link to="/about">關於我們</Link>
          <span className="separator">|</span>
          <Link to="/contact">聯絡我們</Link>
          <span className="separator">|</span>
          <Link to="/privacy">隱私權聲明</Link>
          <span className="separator">|</span>
          <Link to="/terms">使用條款</Link>
        </div>
        <p className="footer-copyright">
          © 2026 計程車執業登記證題庫練習系統
        </p>
        <p className="footer-disclaimer">
          本站為個人經營之非官方網站，題庫來源為警政署及各縣市警察局公開題庫
        </p>
        <p className="footer-bank-updated">
          題庫更新日期：{QUESTION_BANK_UPDATED}
        </p>
      </div>
    </footer>
  )
}

export default Footer
