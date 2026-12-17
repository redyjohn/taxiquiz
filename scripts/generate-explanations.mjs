/**
 * 為題庫題目產生學習用解析（不取代官方答案）。
 * 僅依題幹與正確選項推論；不虛構法條編號。題目本身出現的數字可引用。
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const DISCLAIMER = '（本解析由本站整理供學習參考，正式以官方題庫與警察／監理機關公告為準。）'

function getCorrectIndex(q) {
  if (typeof q.correct_answer === 'boolean') return null
  if (typeof q.correct_answer === 'number') {
    return q.correct_answer > 0 ? q.correct_answer - 1 : q.correct_answer
  }
  if (typeof q.correctAnswer === 'number') return q.correctAnswer
  return null
}

function getCorrectText(q) {
  if (typeof q.correct_answer === 'boolean') {
    return q.correct_answer ? '是（正確）' : '否（錯誤）'
  }
  const idx = getCorrectIndex(q)
  if (idx == null || !Array.isArray(q.options)) return null
  return q.options[idx]
}

function getWrongTexts(q) {
  const idx = getCorrectIndex(q)
  if (idx == null || !Array.isArray(q.options)) return []
  return q.options.filter((_, i) => i !== idx)
}

function explainBooleanTF(q) {
  if (q.correct_answer === true) {
    return `本題答案為「是」。題幹所述與交通／計程車執業相關規定一致；請把關鍵條件（時間、距離、對象、禁止或應作為）一起記牢。${DISCLAIMER}`
  }
  const stem = q.question || ''
  let hint = '題幹與正確規定不符'
  if (/臨時停車/.test(stem) && /10分鐘/.test(stem)) {
    hint = '臨時停車定義強調引擎未熄火、可立即駛離等條件，題幹寫法易混淆，請對照正確定義'
  } else if (/異動|申報|查驗/.test(stem)) {
    hint = '執業登記異動／查驗的期限或程序與題幹不符，請只記正確期限'
  } else if (/消防车|救護車|警備車|工程救險/.test(stem)) {
    hint = '聞緊急車輛警號時應依規定停讓／讓道，題幹寫法不正確'
  } else if (/\d+日|\d+小時|\d+公尺|\d+元/.test(stem)) {
    hint = '題幹中的數字門檻不正確，此類題只記對的數字，不要把錯誤數字留在印象裡'
  }
  return `本題答案為「否」。${hint}。是非題建議只熟記正確敘述，錯誤題幹看過就略過。${DISCLAIMER}`
}

function explainMC(q, category) {
  const correct = getCorrectText(q)
  const wrongs = getWrongTexts(q)
  const stem = q.question || ''

  let lead
  if (/何者錯誤|下列敘述何者錯誤|何者不正確/.test(stem)) {
    lead = `本題問「何者錯誤」，應選「${correct}」——此句不符合規定；其餘選項通常符合規定。`
  } else if (/何者正確|下列敘述何者正確/.test(stem)) {
    lead = `本題問「何者正確」，正確選項為「${correct}」。其餘選項在關鍵動作、距離、時間或對象上有誤。`
  } else {
    lead = `正確答案是「${correct}」。`
  }

  let detail
  if (category === '地理') {
    if (/交流道|國道|快速道路/.test(stem)) {
      detail = '地理交流道題可用「地點 ↔ 最近交流道」配對記憶。'
    } else if (/火車站|捷運|客運|飯店|大學|醫院/.test(stem)) {
      detail = '地標題請結合行政區與相對方位來記，避免只背單一名稱。'
    } else {
      detail = '地理題建議用地圖聯想：地點＋相對位置一起記。'
    }
  } else if (/公尺|小時|分鐘|年|日|元/.test(String(correct))) {
    detail = `此題屬數字門檻型，請把「${correct}」與題幹情境綁在一起背。`
  } else if (/禁止|不得|不可/.test(String(correct))) {
    detail = '此題強調禁止／不得的行為界線，先抓情境再對應限制。'
  } else if (/執業登記|計程車/.test(stem)) {
    detail = '此題屬計程車執業管理規定，重點在期限、文件或處置方式。'
  } else if (/高速公路|匝道|隧道/.test(stem)) {
    detail = '高速公路／匝道／隧道題著重安全與通行限制。'
  } else if (/停車|臨時停車/.test(stem)) {
    detail = '停車與臨時停車定義、禁止路段是高頻考點。'
  } else {
    detail = '答題時先看清是問正確還是錯誤，再比對選項關鍵字。'
  }

  let contrast = ''
  if (wrongs.length > 0 && wrongs.length <= 3) {
    contrast = `易混淆選項：${wrongs.map((w) => `「${w}」`).join('、')}，可用刪去法排除。`
  }

  return `${lead}${detail}${contrast}${DISCLAIMER}`
}

function explainQuestion(q, category) {
  if (typeof q.correct_answer === 'boolean') return explainBooleanTF(q)
  return explainMC(q, category)
}

const targets = [
  { file: 'public/data/Regulations/ReguMultChoice.json', category: '法規' },
  { file: 'public/data/Regulations/ReguTuOrFalse.json', category: '法規' },
  { file: 'public/data/Geography/MultipleChoice/TaipeiMultiple.json', category: '地理' },
  { file: 'public/data/Geography/MultipleChoice/TaichungMultiple.json', category: '地理' },
  { file: 'public/data/Geography/TrueOrFalse/TaipeiTF.json', category: '地理' },
]

let written = 0
for (const t of targets) {
  const full = path.join(root, t.file)
  const data = JSON.parse(fs.readFileSync(full, 'utf8'))
  if (!data.questions?.length) {
    console.log(`Skip empty ${t.file}`)
    continue
  }
  data.questions = data.questions.map((q) => {
    if (q.explanation && String(q.explanation).trim()) return q
    written += 1
    return { ...q, explanation: explainQuestion(q, t.category) }
  })
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n')
  console.log(`${t.file}: ${data.questions.length} questions with explanations`)
}
console.log(`Newly written: ${written}`)
