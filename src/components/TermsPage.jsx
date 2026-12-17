import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import './TermsPage.css'

function TermsPage() {
  return (
    <div className="terms-page">
      <SEOHead 
        title="使用條款"
        description="計程車執業登記證題庫練習平台使用條款，服務說明、非官方網站聲明、題庫來源及免責聲明。"
        path="/terms"
      />
      <header className="terms-header">
        <Link to="/" className="back-link">← 返回首頁</Link>
        <h1>使用條款</h1>
        <p className="last-updated">最後更新：2026年2月</p>
      </header>

      <div className="terms-content">
        <section>
          <h2>一、服務說明</h2>
          <p>
            計程車執業登記證題庫練習平台（以下稱「本平台」）提供計程車執業登記證考試相關的題庫練習、模擬測驗及考照資訊服務。
            本平台為個人經營之非營利性質網站，旨在協助有意成為計程車司機的學員準備考試。
          </p>
        </section>

        <section className="disclaimer-section">
          <h2>二、重要聲明</h2>
          <div className="important-notice">
            <h3>⚠️ 非官方網站聲明</h3>
            <p>
              本平台<strong>並非政府機關或官方網站</strong>。本平台與交通部、內政部警政署、各縣市警察局或任何政府單位均無隸屬關係。
            </p>
          </div>
          <div className="important-notice">
            <h3>📚 題庫來源說明</h3>
            <p>
              本平台所使用之題庫內容，係參考內政部警政署「計程車駕駛人服務網」及各地警察局公開發布之題庫資料整理而成。
              題庫來源為警政署及各縣市警察局之公開題庫，本平台僅提供練習使用，並非考試正式題目。
            </p>
          </div>
          <div className="important-notice">
            <h3>📋 資訊僅供參考</h3>
            <p>
              本平台所提供之法規、資格條件、考試流程、收入分析等相關資訊，僅供參考用途。
              實際規定以交通部公路局、內政部警政署計程車駕駛人服務網及各地警察局、監理所之最新公告為準。
              相關規定可能隨時調整，請於報考前向主管機關確認最新資訊。
            </p>
          </div>
        </section>

        <section>
          <h2>三、使用規範</h2>
          <ul>
            <li>使用者應遵守中華民國相關法律規定使用本平台服務。</li>
            <li>使用者不得將本平台內容用於任何非法或商業營利用途。</li>
            <li>使用者不得以任何方式干擾或破壞本平台之正常運作。</li>
            <li>使用者不得擅自複製、修改、散布本平台之內容，除非取得本平台書面同意。</li>
          </ul>
        </section>

        <section>
          <h2>四、智慧財產權</h2>
          <p>
            本平台之網站設計、程式碼、介面配置等，除題庫內容外，均為本平台所有或經授權使用。
            題庫內容來源為政府公開資料，使用者引用時請註明出處。
          </p>
        </section>

        <section>
          <h2>五、免責聲明</h2>
          <ul>
            <li>本平台不保證題庫內容之完整性、正確性或即時性。考試題目以實際測驗為準。</li>
            <li>使用者因使用本平台服務所產生之任何損失，本平台不負賠償責任。</li>
            <li>本平台得隨時修改、暫停或終止全部或部分服務，無須事先通知。</li>
            <li>對於本平台連結之第三方網站內容，本平台不負任何責任。</li>
          </ul>
        </section>

        <section>
          <h2>六、條款修訂</h2>
          <p>
            本平台保留隨時修訂本使用條款之權利。條款修訂後，將於本頁面公告最新版本。
            繼續使用本平台服務即表示您同意接受修訂後之條款。
          </p>
        </section>

        <section>
          <h2>七、聯絡方式</h2>
          <p>
            若您對本使用條款有任何疑問，歡迎來信：
            <a href="mailto:feworking1008@gmail.com">feworking1008@gmail.com</a>
          </p>
        </section>
      </div>
    </div>
  )
}

export default TermsPage
