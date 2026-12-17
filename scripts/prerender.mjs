import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
const templatePath = path.join(distDir, 'index.html')

const BASE_URL = 'https://taiwantaxiquiz.vercel.app'

const routes = [
  { 
    path: '/', 
    outputPath: 'index.html',
    title: '計程車執業登記證題庫練習 - 2026 最新全台地理與法規模擬測驗',
    description: '2026 計程車執業登記證題庫練習，提供全台 22 縣市地理題庫與法規題庫、模擬測驗。免費線上測驗幫助您一次通過執業登記證考試。',
    content: `
      <h1>計程車執業登記證題庫練習</h1>
      <p>2026 最新全台地理與法規模擬測驗</p>
      <h2>2026 年計程車執業登記證考照全攻略：制度概況與準備指南</h2>
      <p>要在台灣合法開啟計程車或多元計程車（如 Uber）的職業生涯，取得「計程車駕駛人執業登記證」是不可或缺的關鍵步驟。</p>
      <h3>執業登記證報考基本資格</h3>
      <p>根據最新規定，報考者須年滿 20 歲且具備中華民國國籍，或持有有效之長期居留證。最重要的前提是必須先取得「職業小客車駕駛執照」。</p>
      <h3>測驗科目與合格標準</h3>
      <p>計程車執業登記證考試主要分為兩大科目：執業相關法規與地理環境測驗。兩科總分均須達到 70 分以上方為合格。</p>
      <h3>為什麼選擇本站練習？</h3>
      <p>本系統收錄 2026 年全台 22 個縣市的最新題庫，包含法規選擇題 293 題、是非題 284 題，以及各考區數千題地理環境題目。</p>
      <nav>
        <a href="/practice">題庫練習</a>
        <a href="/guide">考照百科中心</a>
        <a href="/about">關於我們</a>
      </nav>
    `
  },
  { 
    path: '/about', 
    outputPath: 'about/index.html',
    title: '關於我們 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證題庫練習平台，為有意成為計程車司機的學員提供免費、易用的線上題庫練習服務。',
    content: `
      <h1>關於我們</h1>
      <h2>計程車執業登記證題庫練習平台</h2>
      <p>本平台是一個專為計程車執業登記證考試所設計的題庫練習系統，目標是幫助有意成為計程車司機的學員，透過系統化練習提升考照通過率。</p>
      <h2>平台特色</h2>
      <ul>
        <li>完整題庫涵蓋：法規與地理兩大類別，涵蓋全台 22 縣市考區</li>
        <li>多元練習模式：選擇題、是非題、模擬測驗、縣市綜合測驗</li>
        <li>即時反饋：答題後立即顯示正確答案</li>
        <li>題庫導讀：可完整瀏覽所有題目與正確答案</li>
        <li>考試注意事項：提供考照流程、準備技巧與相關資訊</li>
      </ul>
      <h2>我們的目標</h2>
      <p>計程車執業登記證考試是成為計程車司機的重要門檻。我們希望透過免費、易用的線上題庫練習，降低學員的準備負擔，讓更多人能順利通過考試，實現職業目標。</p>
      <h2>聯絡我們</h2>
      <p>如有題庫錯誤回報或建議，歡迎來信：<a href="mailto:feworking1008@gmail.com">feworking1008@gmail.com</a></p>
    `
  },
  { 
    path: '/privacy', 
    outputPath: 'privacy/index.html',
    title: '隱私權聲明 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證題庫練習平台隱私權聲明，說明我們如何收集、使用、儲存及保護您的個人資料。',
    content: `
      <h1>隱私權聲明</h1>
      <p>最後更新：2026年2月</p>
      <h2>一、概述</h2>
      <p>計程車執業登記證題庫練習平台（以下稱「本平台」）重視您的隱私權。本隱私權聲明說明我們如何收集、使用、儲存及保護您的個人資料，以及您對資料的相關權利。</p>
      <h2>二、Cookie 使用</h2>
      <p>本平台可能使用 Cookie 及類似技術來改善您的使用體驗。</p>
      <h2>三、Google AdSense 廣告</h2>
      <p>本平台使用 Google AdSense 提供廣告服務。</p>
      <h2>四、第三方服務</h2>
      <p>本平台可能使用 Google AdSense、分析工具及託管服務等第三方服務。</p>
      <h2>五、資料安全</h2>
      <p>我們採取適當的技術與組織措施保護您的資料安全，防止未經授權的存取、洩露或毀損。</p>
      <h2>六、聯絡我們</h2>
      <p>若您對本隱私權聲明有任何疑問，歡迎來信：<a href="mailto:feworking1008@gmail.com">feworking1008@gmail.com</a></p>
    `
  },
  { 
    path: '/contact', 
    outputPath: 'contact/index.html',
    title: '聯絡我們 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證題庫練習平台聯絡方式，題庫錯誤回報、功能建議或合作洽談。',
    content: `
      <h1>聯絡我們</h1>
      <h2>與我們取得聯繫</h2>
      <p>感謝您使用計程車執業登記證題庫練習平台！如果您有任何問題、建議或回報，歡迎透過以下方式與我們聯繫。</p>
      <h3>電子郵件</h3>
      <p>如有題庫錯誤回報、功能建議或任何問題，歡迎來信：<a href="mailto:feworking1008@gmail.com">feworking1008@gmail.com</a></p>
      <h2>常見聯繫事項</h2>
      <h3>題庫錯誤回報</h3>
      <p>發現題目內容、答案或選項有誤？請來信告知題號、題目內容及正確資訊，我們會盡速修正。</p>
      <h3>功能建議</h3>
      <p>對網站有任何改善建議或新功能需求？歡迎提供您的寶貴意見，協助我們持續優化使用體驗。</p>
      <h3>合作洽談</h3>
      <p>如有商業合作或內容授權相關事宜，請透過電子郵件聯繫，我們會盡快回覆。</p>
      <h2>回覆時間</h2>
      <p>我們通常會在 1-3 個工作天內回覆您的來信。</p>
    `
  },
  { 
    path: '/terms', 
    outputPath: 'terms/index.html',
    title: '使用條款 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證題庫練習平台使用條款，服務說明、非官方網站聲明、題庫來源及免責聲明。',
    content: `
      <h1>使用條款</h1>
      <p>最後更新：2026年2月</p>
      <h2>一、服務說明</h2>
      <p>計程車執業登記證題庫練習平台（以下稱「本平台」）提供計程車執業登記證考試相關的題庫練習、模擬測驗及考照資訊服務。本平台為個人經營之非營利性質網站，旨在協助有意成為計程車司機的學員準備考試。</p>
      <h2>二、重要聲明</h2>
      <h3>非官方網站聲明</h3>
      <p>本平台並非政府機關或官方網站。本平台與交通部、內政部警政署、各縣市警察局或任何政府單位均無隸屬關係。</p>
      <h3>題庫來源說明</h3>
      <p>本平台所使用之題庫內容，係參考內政部警政署「計程車駕駛人服務網」及各地警察局公開發布之題庫資料整理而成。題庫來源為警政署及各縣市警察局之公開題庫，本平台僅提供練習使用，並非考試正式題目。</p>
      <h3>資訊僅供參考</h3>
      <p>本平台所提供之法規、資格條件、考試流程、收入分析等相關資訊，僅供參考用途。實際規定以交通部公路局、內政部警政署計程車駕駛人服務網及各地警察局、監理所之最新公告為準。</p>
      <h2>三、使用規範</h2>
      <p>使用者應遵守中華民國相關法律規定使用本平台服務。</p>
      <h2>四、免責聲明</h2>
      <p>本平台不保證題庫內容之完整性、正確性或即時性。考試題目以實際測驗為準。</p>
      <h2>五、聯絡方式</h2>
      <p>若您對本使用條款有任何疑問，歡迎來信：<a href="mailto:feworking1008@gmail.com">feworking1008@gmail.com</a></p>
    `
  },
  { 
    path: '/guide', 
    outputPath: 'guide/index.html',
    title: '考照百科中心 - 計程車執業登記證題庫練習',
    description: '計程車執業登記證考照百科中心，提供考試相關資訊、準備技巧與產業分析文章。',
    content: `
      <h1>考照百科中心</h1>
      <p>計程車執業登記證相關資訊、準備技巧與產業分析</p>
      <h2>文章索引</h2>
      <p>點選下方連結，即可閱讀完整文章。文章內容由站長整理撰寫，並定期更新。</p>
      <nav>
        <a href="/guide/how-to-pass">如何一次考上營業登記</a>
        <a href="/guide/driver-qualifications">計程車司機需要具備什麼資格？</a>
        <a href="/guide/professional-license">什麼是職業小客車駕照？</a>
        <a href="/guide/business-registration">什麼是計程車營業登記？</a>
        <a href="/guide/income-analysis">計程車司機收入分析</a>
        <a href="/guide/uber-comparison">台灣 Uber 司機比較</a>
      </nav>
    `
  },
  { 
    path: '/guide/how-to-pass', 
    outputPath: 'guide/how-to-pass/index.html',
    title: '如何一次考上營業登記 - 計程車執業登記證題庫練習',
    description: '分享兩週衝刺備考經驗，包含法規與地理科目的諧音記法、是非題策略，以及考前確認考試範圍的重要性。',
    content: `
      <h1>如何一次考上營業登記</h1>
      <p>最後更新：2026年2月</p>
      <h2>備考時程規劃</h2>
      <h3>兩週衝刺計畫</h3>
      <p>扣除建構網站與了解流程的時間，建議以兩週為基準進行備考。第一週專攻法規科目，第二週主攻地理科目，最後兩天進行模擬測驗與錯題複習。</p>
      <h2>法規科目讀書技巧</h2>
      <h3>選擇題諧音記法</h3>
      <p>法規選擇題建議使用諧音記法。例如：公共汽車招呼站多少公尺內不得臨時停車？正確答案是 10 公尺，可用「臨10停車」記憶。</p>
      <h3>是非題只看正確題目</h3>
      <p>是非題部分，只看正確題目，錯誤題目一律跳過。千萬不要讓錯誤題目留在腦海裡，以免考試時混淆。</p>
      <h2>地理科目讀書技巧</h2>
      <h3>地理諧音與聯想法</h3>
      <p>地理題同樣可用諧音記法。例如：二水鄉公所位於二水鄉哪條路上？正確答案是南通路，可用「惡（二）水難（南）通」聯想。</p>
      <h2>綜合建議</h2>
      <p>法規先優先讀完，題目是固定的。先讀選擇題再讀是非題，選擇題比較好記，諧音方法較多。最後祝大家金榜題名！</p>
    `
  },
  { 
    path: '/guide/driver-qualifications', 
    outputPath: 'guide/driver-qualifications/index.html',
    title: '計程車司機需要具備什麼資格？ - 計程車執業登記證題庫練習',
    description: '詳細說明年齡、職業駕照、執業登記證、良民證與交通違規紀錄等硬性要求，以及靠行掛牌流程。',
    content: `
      <h1>計程車司機需要具備什麼資格？</h1>
      <p>最後更新：2026年2月</p>
      <h2>年齡與基本條件</h2>
      <h3>年齡限制</h3>
      <p>要成為計程車司機，通常須年滿 20 歲以上。滿 60 歲者需每年接受體格檢查，通過後才能繼續執業。報考職業駕照須滿 20 歲、未滿 65 歲；報考執業登記證須滿 20 歲，70 歲以上須經特殊審核。</p>
      <h2>駕照與證照要求</h2>
      <h3>職業小客車駕照（職小）</h3>
      <p>計程車司機必須持有有效之小型車職業駕照。此駕照由交通部公路局核發，與普通自用小客車駕照不同，專供營業載客使用。</p>
      <h3>計程車執業登記證</h3>
      <p>執業登記證由警察機關（各直轄市／縣市警察局）核發，是計程車專屬的營業許可證。必須同時持有職業駕照與執業登記證，才能靠行車行、正式上路載客。</p>
      <h2>刑事紀錄與品行要求</h2>
      <p>申請執業登記時，警察機關會查核您的警察刑事紀錄證明書（俗稱良民證）。若有重大刑事紀錄，將無法取得執業登記證。</p>
      <h2>靠行與掛牌</h2>
      <p>取得執業登記證後，須將職業駕照、執業登記證及車輛等文件，向計程車客運業或運輸合作社辦理靠行。靠行後才能申請計程車牌照，正式營業。</p>
    `
  },
  { 
    path: '/guide/professional-license', 
    outputPath: 'guide/professional-license/index.html',
    title: '什麼是職業小客車駕照？ - 計程車執業登記證題庫練習',
    description: '解釋一般駕照與職業駕照的差異，報考體檢注意事項，以及路考 S 型、T 型等重點。',
    content: `
      <h1>什麼是職業小客車駕照？</h1>
      <p>最後更新：2026年2月</p>
      <h2>一般駕照與職業駕照的差異</h2>
      <h3>普通小型車駕照</h3>
      <p>普通小型車駕照（自用小客車駕照）僅能用於自用或非營業用途。持普通駕照者不得以計程車、Uber、多元化計程車等營業載客。</p>
      <h3>職業小客車駕照</h3>
      <p>職業小客車駕照（也稱職業小型車駕照，簡稱職小）由台灣交通部公路局核發，專門用於以駕駛小客車為職業，如計程車、Uber、多元化計程車等營業用途。</p>
      <h2>報考條件與資格</h2>
      <h3>年齡與駕照資格</h3>
      <p>年齡：滿 20 歲、未滿 65 歲（現役軍公教人員不得報考）。駕照資格：已持有普通小型車駕照滿 3 個月以上。</p>
      <h3>體檢注意事項</h3>
      <p>體檢須最先完成，建議提前 1 週進行。至公立醫院、衛生所或監理所指定診所進行體格檢查與體能測驗。</p>
      <h2>考取流程與路考重點</h2>
      <p>考試當天順序：體檢 → 筆試 → 路考。筆試僅考「機械常識」，路考使用監理站手排車考驗，比普通路考更嚴格，多考「曲線進退（S 型）」與「曲巷調頭（T 型）」。</p>
    `
  },
  { 
    path: '/guide/business-registration', 
    outputPath: 'guide/business-registration/index.html',
    title: '什麼是計程車營業登記？ - 計程車執業登記證題庫練習',
    description: '說明測驗流程、領證程序與年度查驗制度，執業登記證與職業駕照的差異。',
    content: `
      <h1>什麼是計程車營業登記？</h1>
      <p>最後更新：2026年2月</p>
      <h2>執業登記證與職業駕照的區別</h2>
      <h3>職業駕照</h3>
      <p>職業駕照由公路監理單位（交通部公路局）核發，證明您有資格駕駛營業小客車，可開計程車、租賃車等。</p>
      <h3>執業登記證</h3>
      <p>執業登記證由警察機關（各直轄市／縣市警察局）核發，是計程車專屬的營業許可證。必須同時持有職業駕照與執業登記證，才能靠行車行掛牌、正式開計程車營業。</p>
      <h2>測驗流程</h2>
      <h3>報名測驗</h3>
      <p>地點：戶籍地或執業地的警察局交通大隊／交通隊。費用：約 300 元（測驗加講習費）。</p>
      <h3>筆試科目</h3>
      <p>科目二科，各 50 題（是非加選擇題），每題 2 分，70 分及格：執業相關法令、地理環境。</p>
      <h2>領證程序與後續查驗</h2>
      <p>測驗通過後須參加講習，約 8 至 16 小時。領證後即可靠行車行掛牌，正式營業。每年須於出生月前後 1 個月內，至原發證警察局查驗。</p>
    `
  },
  { 
    path: '/guide/income-analysis', 
    outputPath: 'guide/income-analysis/index.html',
    title: '計程車司機收入分析 - 計程車執業登記證題庫練習',
    description: '油資、保養、靠行費等成本計算，尖峰離峰營收差異，官方統計與實際收入分析。',
    content: `
      <h1>計程車司機收入分析</h1>
      <p>最後更新：2026年2月</p>
      <h2>官方平均數據</h2>
      <h3>專職司機收入（2023 年調查）</h3>
      <p>根據交通部公路局 2023 年計程車營運狀況調查：每月營業總收入約 4.88 萬元，每月營業支出約 2.18 萬元，每月淨收入約 2.7 萬元。多元化計程車淨收入更高，約 3.24 萬元。</p>
      <h2>成本計算詳解</h2>
      <h3>油資與保養</h3>
      <p>油資：每月約 8,000 至 15,000 元。保養：每月約 2,000 至 5,000 元。</p>
      <h3>靠行費與保險</h3>
      <p>靠行費：每月 500 至 3,000 元。保險：每月約 2,000 至 4,000 元。</p>
      <h2>不同時段營收差異</h2>
      <p>尖峰時段（上班、下班）需求高，時薪可達 400 至 600 元以上。離峰時段空車率高，時薪可能降至 200 至 300 元。</p>
      <h2>結論與建議</h2>
      <p>平均收入不高（官方 2.7 萬），適合有經驗、肯拼的人。想賺更多，建議加入大型車隊。</p>
    `
  },
  { 
    path: '/guide/uber-comparison', 
    outputPath: 'guide/uber-comparison/index.html',
    title: '台灣 Uber 司機比較 - 計程車執業登記證題庫練習',
    description: '多元計程車與傳統小黃的優缺點、抽成比例、客源差異與工作條件比較。',
    content: `
      <h1>台灣 Uber 司機比較</h1>
      <p>最後更新：2026年2月</p>
      <h2>多元化計程車與傳統小黃的差異</h2>
      <h3>Uber 多元化計程車（UberX）</h3>
      <p>合法計程車（白底紅字車牌），須持有職業駕照與計程車執業登記證，加入合作車隊上線。平台抽成約 25%，月淨收入約 6 至 12 萬元。</p>
      <h3>Uber 傳統計程車（優步小黃）</h3>
      <p>透過 Uber App 叫傳統黃色計程車。抽成 0% 至 15%，月淨收入約 5 至 10 萬元。成本較低，但競爭激烈。</p>
      <h2>抽成比例與成本比較</h2>
      <p>Uber 多元化抽成 25%，總成本 3 至 5 萬元。傳統小黃抽成 0% 至 15%，總成本 2 至 3 萬元。</p>
      <h2>客源差異與工作條件</h2>
      <p>Uber 多元化 App 派單穩定，傳統小黃路邊攬客加車隊派單。</p>
      <h2>結論與建議</h2>
      <p>時間自由、想兼職 → Uber 多元化。想省成本、熟悉路段 → 傳統小黃。</p>
    `
  },
  { 
    path: '/practice', 
    outputPath: 'practice/index.html',
    title: '題庫練習 - 計程車執業登記證題庫練習',
    description: '選擇您要練習的計程車執業登記證題目範圍，包含法規與地理兩大類別，全台 22 縣市考區題庫。',
    noIndex: true,
    content: `
      <h1>計程車執業登記證 題庫練習系統</h1>
      <p>選擇您要練習的題目範圍</p>
      <h2>選擇類別</h2>
      <p>請選擇法規或地理類別，然後選擇考區、地區和題型開始練習。</p>
      <nav>
        <a href="/">返回首頁</a>
      </nav>
    `
  },
  { 
    path: '/read', 
    outputPath: 'read/index.html',
    title: '題庫導讀 - 計程車執業登記證題庫練習',
    description: '瀏覽計程車執業登記證完整題庫，包含法規與地理類別所有題目與正確答案。',
    noIndex: true,
    content: `
      <h1>題庫導讀</h1>
      <p>瀏覽完整題庫，包含法規與地理類別所有題目與正確答案。</p>
      <h2>選擇類別</h2>
      <p>請選擇法規或地理類別開始瀏覽題庫。</p>
      <nav>
        <a href="/">返回首頁</a>
      </nav>
    `
  },
  { 
    path: '/nonexistent-page-for-404', 
    outputPath: '404.html',
    title: '找不到頁面 - 計程車執業登記證題庫練習',
    description: '抱歉，您要找的頁面不存在或已被移除。',
    noIndex: true,
    content: `
      <h1>404 - 找不到此頁面</h1>
      <p>抱歉，您要找的頁面不存在或已被移除。</p>
      <h2>您可能想找的內容：</h2>
      <nav>
        <a href="/">返回首頁</a>
        <a href="/practice">題庫練習</a>
        <a href="/guide">考照百科</a>
        <a href="/about">關於我們</a>
        <a href="/contact">聯絡我們</a>
      </nav>
    `
  },
]

function getCanonicalUrl(route) {
  if (route.path === '/nonexistent-page-for-404') return ''
  return `${BASE_URL}${route.path === '/' ? '' : route.path}`
}

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
}

function applyRouteMeta(html, route) {
  const canonicalUrl = getCanonicalUrl(route)
  const title = escapeHtmlAttr(route.title)
  const description = escapeHtmlAttr(route.description)

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)

  if (/<meta\s+name=["']description["'][^>]*>/i.test(html)) {
    html = html.replace(
      /<meta\s+name=["']description["'][^>]*>/i,
      `<meta name="description" content="${description}" />`
    )
  } else {
    html = html.replace('</head>', `    <meta name="description" content="${description}" />\n  </head>`)
  }

  if (canonicalUrl) {
    if (/<link\s+rel=["']canonical["'][^>]*>/i.test(html)) {
      html = html.replace(
        /<link\s+rel=["']canonical["'][^>]*>/i,
        `<link rel="canonical" href="${canonicalUrl}" />`
      )
    } else {
      html = html.replace('</head>', `    <link rel="canonical" href="${canonicalUrl}" />\n  </head>`)
    }
  } else {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>\s*/i, '')
  }

  const ogReplacements = [
    ['og:title', title],
    ['og:description', description],
    ['og:url', canonicalUrl || BASE_URL],
    ['og:image', `${BASE_URL}/og-image.png`],
    ['og:type', 'website'],
  ]

  for (const [property, content] of ogReplacements) {
    const re = new RegExp(`<meta\\s+property=["']${property}["'][^>]*>`, 'i')
    const tag = `<meta property="${property}" content="${content}" />`
    if (re.test(html)) {
      html = html.replace(re, tag)
    } else {
      html = html.replace('</head>', `    ${tag}\n  </head>`)
    }
  }

  if (route.noIndex) {
    if (/<meta\s+name=["']robots["'][^>]*>/i.test(html)) {
      html = html.replace(
        /<meta\s+name=["']robots["'][^>]*>/i,
        '<meta name="robots" content="noindex, nofollow" />'
      )
    } else {
      html = html.replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>')
    }
  }

  return html
}

function prerender() {
  console.log('Starting static prerender...')

  if (!fs.existsSync(templatePath)) {
    console.error('Template not found at', templatePath)
    process.exit(1)
  }

  const template = fs.readFileSync(templatePath, 'utf-8')

  for (const route of routes) {
    console.log(`Prerendering ${route.path}...`)

    let html = applyRouteMeta(template, route)

    const ssrContent = `
      <div id="root">
        <div class="App">
          <div class="ssr-content" style="max-width: 800px; margin: 0 auto; padding: 2rem; font-family: system-ui, sans-serif;">
            ${route.content}
          </div>
        </div>
      </div>
    `.trim()

    html = html.replace('<div id="root"></div>', ssrContent)

    const outputPath = path.join(distDir, route.outputPath)
    const outputDir = path.dirname(outputPath)

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    fs.writeFileSync(outputPath, html)
    console.log(`  Wrote ${outputPath}`)
  }

  console.log('Prerender complete!')
}

prerender()
