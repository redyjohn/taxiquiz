import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import UiIcon from './UiIcon'
import './ContactPage.css'

function ContactPage() {
  return (
    <div className="contact-page">
      <SEOHead 
        title="聯絡我們"
        description="計程車執業登記證題庫練習平台聯絡方式，題庫錯誤回報、功能建議或合作洽談。"
        path="/contact"
      />
      <header className="contact-header">
        <Link to="/" className="back-link">← 返回首頁</Link>
        <h1>聯絡我們</h1>
      </header>

      <div className="contact-content">
        <section className="contact-intro">
          <h2>與我們取得聯繫</h2>
          <p>
            感謝您使用計程車執業登記證題庫練習平台！如果您有任何問題、建議或回報，歡迎透過以下方式與我們聯繫。
          </p>
        </section>

        <section className="contact-methods">
          <div className="contact-card">
            <div className="contact-icon"><UiIcon name="mail" /></div>
            <h3>電子郵件</h3>
            <p>如有題庫錯誤回報、功能建議或任何問題，歡迎來信：</p>
            <a href="mailto:redyjohn1008@gmail.com" className="contact-email">
              redyjohn1008@gmail.com
            </a>
          </div>
        </section>

        <section className="contact-faq">
          <h2>常見聯繫事項</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>題庫錯誤回報</h3>
              <p>
                發現題目內容、答案或選項有誤？請來信告知題號、題目內容及正確資訊，我們會盡速修正。
              </p>
            </div>
            <div className="faq-item">
              <h3>功能建議</h3>
              <p>
                對網站有任何改善建議或新功能需求？歡迎提供您的寶貴意見，協助我們持續優化使用體驗。
              </p>
            </div>
            <div className="faq-item">
              <h3>合作洽談</h3>
              <p>
                如有商業合作或內容授權相關事宜，請透過電子郵件聯繫，我們會盡快回覆。
              </p>
            </div>
          </div>
        </section>

        <section className="response-time">
          <h2>回覆時間</h2>
          <p>
            我們通常會在 1-3 個工作天內回覆您的來信。如遇例假日或特殊情況，回覆時間可能稍有延遲，敬請見諒。
          </p>
        </section>
      </div>
    </div>
  )
}

export default ContactPage
