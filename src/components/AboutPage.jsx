import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import './AboutPage.css'

const CERTIFICATIONS = [
  { issuer: '台灣神秘客服務稽核管理協會', name: 'CSIM服務稽核管理師' },
  { issuer: '法約爾國際認證機構', name: 'CSIM服務稽核管理師' },
  { issuer: '台灣永續旅行協會', name: '國際永續旅遊標準及管理人才結業' },
  { issuer: 'SGS', name: 'ISO14064-1:2018內部稽核員' },
  { issuer: '考試院', name: '外語領隊證（英語）' },
  { issuer: '考試院', name: '華語導遊證' },
  { issuer: '中華民國產物保險商業同業公會', name: '人身保險業務員' },
  { issuer: '中華民國產物保險商業同業公會', name: '財產保險業務員' },
  { issuer: '教育部國民及學前教育署', name: '全民國防與反毒教育專業講師' },
  { issuer: '全方位探索顧問公司', name: '探索體驗教育引導員' },
]

function AboutPage() {
  return (
    <div className="about-page">
      <SEOHead
        title="關於我們"
        description="計程車執業登記證題庫練習平台簡介：站長「考照達人」、題庫來源、內容更新方式與聯絡資訊。"
        path="/about"
      />
      <header className="about-header">
        <Link to="/" className="back-link">← 返回首頁</Link>
        <h1>關於我們</h1>
      </header>

      <div className="about-content">
        <section className="intro">
          <h2>計程車執業登記證題庫練習平台</h2>
          <p>
            本平台是一個專為計程車執業登記證考試設計的免費題庫練習與考照資訊網站，
            目標是幫助有意成為計程車司機的學員，透過系統化練習與原創解析，提升考照通過率。
          </p>
        </section>

        <section>
          <h2>站長簡介：考照達人</h2>
          <p>
            站長以「考照達人」自居，長年累積多項證照考試經驗，擅長把龐雜法規與實務重點整理成可重複練習的題庫流程。
            本站即是把這套備考方法公開分享，讓更多人能用較少時間掌握考試重點。
          </p>
          <p>目前持有／修習之相關證照與結業證明如下（發行單位 – 證照名稱）：</p>
          <ul className="cert-list">
            {CERTIFICATIONS.map((c) => (
              <li key={`${c.issuer}-${c.name}`}>
                <strong>{c.issuer}</strong> – {c.name}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>內容如何編纂與更新</h2>
          <ul>
            <li>
              <strong>題庫來源：</strong>題目主要整理自內政部警政署「計程車駕駛人服務網」及各地警察局公開題庫；本站非官方網站。
            </li>
            <li>
              <strong>解析說明：</strong>解析由本站依正確答案撰寫，供學習參考；若與官方公告不一致，以官方為準。
            </li>
            <li>
              <strong>文章內容：</strong>考照百科文章依公開規定與實務備考經驗整理，不保證即時性，請於報考前向警察／監理機關確認。
            </li>
            <li>
              <strong>更新方式：</strong>題庫或規定異動時，站長會依公開資料更新；歡迎來信回報錯誤。
            </li>
          </ul>
        </section>

        <section>
          <h2>平台特色</h2>
          <ul>
            <li><strong>完整題庫涵蓋：</strong>法規與地理兩大類別，並持續補齊縣市題庫</li>
            <li><strong>多元練習模式：</strong>選擇題、是非題、模擬測驗、計時模考</li>
            <li><strong>即時反饋與解析：</strong>答題後立即顯示正確答案與學習解析</li>
            <li><strong>題庫解析專區：</strong>可索引的靜態導讀頁，方便複習</li>
            <li><strong>錯題本與進度：</strong>本機儲存錯題與正確率統計</li>
          </ul>
        </section>

        <section>
          <h2>聯絡我們</h2>
          <p>
            如有題庫錯誤回報或建議，歡迎來信：
            <a href="mailto:feworking1008@gmail.com">feworking1008@gmail.com</a>
          </p>
          <p>
            亦可前往 <Link to="/contact">聯絡我們</Link>、
            <Link to="/privacy">隱私權聲明</Link>、
            <Link to="/terms">使用條款</Link> 頁面。
          </p>
        </section>
      </div>
    </div>
  )
}

export default AboutPage
