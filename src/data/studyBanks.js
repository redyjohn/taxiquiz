/**
 * 題庫分段導讀分頁定義（每頁約 25 題）
 */
import { questionStructure, getQuestionBankPath } from './questionStructure.js'

export const STUDY_CHUNK_SIZE = 25

const REGION_SLUGS = {
  臺北市: 'taipei',
  新北市: 'newtaipei',
  基隆市: 'keelung',
  桃園市: 'taoyuan',
  新竹市: 'hsinchu-city',
  新竹縣: 'hsinchu',
  苗栗縣: 'miaoli',
  台中: 'taichung',
  彰化: 'changhua',
  南投: 'nantou',
  雲林縣: 'yunlin',
  嘉義市: 'chiayi-city',
  嘉義縣: 'chiayi',
  台南市: 'tainan',
  高雄市: 'kaohsiung',
  屏東縣: 'pingtung',
  台東縣: 'taitung',
  花蓮縣: 'hualien',
  宜蘭縣: 'yilan',
  澎湖縣: 'penghu',
  金門縣: 'kinmen',
  連江縣: 'lienchiang',
}

function geographyBank(region, type) {
  const slug = REGION_SLUGS[region]
  const typeSlug = type === '選擇題' ? 'mc' : 'tf'
  return {
    id: `${slug}-${typeSlug}`,
    category: '地理',
    type,
    region,
    path: getQuestionBankPath('地理', type, region),
    title: `${region}地理${type}`,
    description: `${region}計程車地理環境${type}，含題目與正確答案。`,
  }
}

export const studyBanks = [
  {
    id: 'regulations-mc',
    category: '法規',
    type: '選擇題',
    region: '',
    path: '/data/Regulations/ReguMultChoice.json',
    title: '法規選擇題',
    description: '計程車執業登記證法規選擇題，含題目與正確答案。',
  },
  {
    id: 'regulations-tf',
    category: '法規',
    type: '是非題',
    region: '',
    path: '/data/Regulations/ReguTuOrFalse.json',
    title: '法規是非題',
    description: '計程車執業登記證法規是非題，含題目與正確答案。',
  },
  ...Object.keys(questionStructure['地理']['選擇題']).map((region) => geographyBank(region, '選擇題')),
  ...Object.keys(questionStructure['地理']['是非題']).map((region) => geographyBank(region, '是非題')),
]

export const studyBankGroups = [
  {
    title: '法規',
    banks: studyBanks.filter((bank) => bank.category === '法規'),
  },
  {
    title: '地理選擇題',
    banks: studyBanks.filter((bank) => bank.category === '地理' && bank.type === '選擇題'),
  },
  {
    title: '地理是非題',
    banks: studyBanks.filter((bank) => bank.category === '地理' && bank.type === '是非題'),
  },
]

export function getStudyBank(id) {
  return studyBanks.find((b) => b.id === id)
}

export function getStudyBankQuestionCount(bank) {
  if (!bank) return 0
  const ranges = bank.region
    ? questionStructure[bank.category]?.[bank.type]?.[bank.region]
    : questionStructure[bank.category]?.[bank.type]?.['']
  if (!ranges?.length) return 0
  return ranges[ranges.length - 1].end
}

export function chunkCount(total, size = STUDY_CHUNK_SIZE) {
  return Math.max(1, Math.ceil(total / size))
}

export function getChunkRange(chunkIndex, total, size = STUDY_CHUNK_SIZE) {
  const start = (chunkIndex - 1) * size + 1
  const end = Math.min(chunkIndex * size, total)
  return { start, end }
}

export function getChunkSlice(items, pageNum, size = STUDY_CHUNK_SIZE) {
  const start = (pageNum - 1) * size
  return items.slice(start, start + size)
}
