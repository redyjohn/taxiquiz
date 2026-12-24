import { Link } from 'react-router-dom'
import SEOHead from './SEOHead'
import { QUESTION_BANK_UPDATED } from '../data/questionBankMeta'
import './AboutPage.css'

function AboutPage() {
  return (
    <div className="about-page">
      <SEOHead
        title="關於我們"
        description="計程車執業登記證題庫練習平台簡介：題庫來源、核對日期、勘誤方式與聯絡資訊。"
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
            目標是幫助有意成為計程車司機的學員，透過系統化練習與題目、正確答案導讀，提升考照通過率。
          </p>
        </section>

        <section>
          <h2>站長簡介：考照達人</h2>
          <p>
            站長以「考照達人」自居，把法規與實務重點整理成可重複練習的題庫流程。
            本站即是把這套備考方法公開分享，讓更多人能用較少時間掌握考試重點。
          </p>
        </section>

        <section>
          <h2>題庫來源</h2>
          <p>
            題目主要整理自內政部警政署「計程車駕駛人服務網」及各地警察局公開題庫。本站非官方網站，正式題目與答案以官方題庫及警察、監理機關公告為準。
          </p>
          <p>
            服務網：
            <a href="https://tx3.npa.gov.tw" target="_blank" rel="noreferrer">https://tx3.npa.gov.tw</a>
          </p>
        </section>

        <section>
          <h2>核對日期</h2>
          <p>
            題庫更新日期：{QUESTION_BANK_UPDATED}。最近一次核對日期為 {QUESTION_BANK_UPDATED}。當日已依交通法令是非題及選擇題題庫更新法規是非題與選擇題，並對照現行法條完成法規選擇題導讀第 1 頁至第 12 頁（題號 1 至 288），以及法規是非題導讀第 1 頁至第 12 頁（題號 1 至 277）的解析。同日亦已依警政署下載的各縣市地理環境題庫，核對並更新地理是非題與選擇題。考照百科中的基本工資、計程車營運調查與規費資料亦已更新。題庫答案與現行法規或現行機關名稱不一致時，解析會註明。地理導讀頁依題庫列出題目與正確答案。
          </p>
        </section>

        <section>
          <h2>勘誤方式</h2>
          <p>
            若發現題目、答案、解析或文章資料有誤，請來信
            <a href="mailto:redyjohn1008@gmail.com">redyjohn1008@gmail.com</a>
            ，或使用
            <Link to="/contact">聯絡我們</Link>
            頁面。來信請附上頁面網址、題號或段落、您認為正確的內容，以及可核對的官方來源。核對後會更新該頁，並在關於我們寫明最近核對日期。
          </p>
        </section>

        <section>
          <h2>內容如何編纂與更新</h2>
          <ul>
            <li>
              <strong>文章內容：</strong>考照百科文章依公開規定與官方統計整理，並附來源連結。規定與數字可能調整，報考前請再向警察或監理機關確認。
            </li>
            <li>
              <strong>更新方式：</strong>題庫、法條或官方統計異動時，會依公開資料更新已核對頁面。
            </li>
          </ul>
        </section>

        <section>
          <h2>平台特色</h2>
          <ul>
            <li><strong>完整題庫涵蓋：</strong>法規與地理兩大類別，並持續補齊縣市題庫</li>
            <li><strong>多元練習模式：</strong>選擇題、是非題、模擬測驗、計時模考</li>
            <li><strong>即時反饋：</strong>答題後立即顯示正確答案</li>
            <li><strong>題庫完整導讀：</strong>一次列出完整題庫；法規題若有解析，會列在正確答案後方</li>
            <li><strong>題庫分段導讀：</strong>導讀頁列出題目與正確答案；已核對頁面另附解析，方便複習</li>
            <li><strong>錯題本與進度：</strong>本機儲存錯題與正確率統計</li>
          </ul>
        </section>

        <section>
          <h2>聯絡我們</h2>
          <p>
            如有題庫錯誤回報或建議，歡迎來信：
            <a href="mailto:redyjohn1008@gmail.com">redyjohn1008@gmail.com</a>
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
