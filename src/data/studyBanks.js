/**
 * 可索引的題庫導讀分頁定義（每頁約 25 題）
 */
export const STUDY_CHUNK_SIZE = 25

export const studyBanks = [
  {
    id: 'regulations-mc',
    category: '法規',
    type: '選擇題',
    region: '',
    path: '/data/Regulations/ReguMultChoice.json',
    title: '法規選擇題解析',
    description: '計程車執業登記證法規選擇題，含正確答案與學習解析。',
  },
  {
    id: 'regulations-tf',
    category: '法規',
    type: '是非題',
    region: '',
    path: '/data/Regulations/ReguTuOrFalse.json',
    title: '法規是非題解析',
    description: '計程車執業登記證法規是非題，含正確答案與學習解析。',
  },
  {
    id: 'taipei-mc',
    category: '地理',
    type: '選擇題',
    region: '臺北市',
    path: '/data/Geography/MultipleChoice/TaipeiMultiple.json',
    title: '臺北市地理選擇題解析',
    description: '臺北市計程車地理環境選擇題，含正確答案與學習解析。',
  },
  {
    id: 'taichung-mc',
    category: '地理',
    type: '選擇題',
    region: '台中',
    path: '/data/Geography/MultipleChoice/TaichungMultiple.json',
    title: '台中地理選擇題解析',
    description: '台中地區計程車地理環境選擇題，含正確答案與學習解析。',
  },
  {
    id: 'taipei-tf',
    category: '地理',
    type: '是非題',
    region: '臺北市',
    path: '/data/Geography/TrueOrFalse/TaipeiTF.json',
    title: '臺北市地理是非題解析',
    description: '臺北市計程車地理環境是非題，含正確答案與學習解析。',
  },
]

export function getStudyBank(id) {
  return studyBanks.find((b) => b.id === id)
}

export function chunkCount(total, size = STUDY_CHUNK_SIZE) {
  return Math.max(1, Math.ceil(total / size))
}

export function getChunkRange(chunkIndex, total, size = STUDY_CHUNK_SIZE) {
  const start = (chunkIndex - 1) * size + 1
  const end = Math.min(chunkIndex * size, total)
  return { start, end }
}
