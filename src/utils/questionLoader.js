// 題目載入工具函數
import { normalizeQuestionData } from './normalizeQuestionData'

/**
 * 從 JSON 檔案載入題目
 * @param {string} path - JSON 檔案路徑
 * @returns {Promise<Object>} 題庫資料
 */
export async function loadQuestionBank(path) {
  try {
    const response = await fetch(path)
    if (!response.ok) {
      throw new Error(`無法載入題庫: ${response.statusText}`)
    }
    const data = await response.json()
    return normalizeQuestionData(data, path)
  } catch (error) {
    console.error("載入題庫時發生錯誤:", error)
    throw error
  }
}

/**
 * 根據範圍篩選題目
 * @param {Array} questions - 題目陣列
 * @param {number} start - 起始題號
 * @param {number} end - 結束題號
 * @returns {Array} 篩選後的題目
 */
export function filterQuestionsByRange(questions, start, end) {
  return questions.filter(q => q.id >= start && q.id <= end)
}

/**
 * 打亂題目順序
 * @param {Array} questions - 題目陣列
 * @returns {Array} 打亂後的題目
 */
export function shuffleQuestions(questions) {
  const shuffled = [...questions]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}



