import { convertTrueOrFalseFormat, convertMultipleChoiceFormat } from './questionValidator.js'

/**
 * 將題庫 JSON（陣列舊格式或標準物件格式）轉成統一的 questions 結構。
 * 法規選擇題會保留 explanation。
 */
export function normalizeQuestionData(data, path = '') {
  if (Array.isArray(data)) {
    const isTrueOrFalse = data.length > 0 &&
      data[0].correct_answer !== undefined &&
      (typeof data[0].correct_answer === 'boolean' || data[0].options === undefined)

    const convertedQuestions = isTrueOrFalse
      ? convertTrueOrFalseFormat(data)
      : data.map(convertMultipleChoiceFormat)

    return {
      category: path.includes('Geography') ? '地理' : '法規',
      type: isTrueOrFalse ? '是非題' : '選擇題',
      region: path.includes('Taichung') ? '台中'
        : path.includes('Changhua') ? '彰化'
        : path.includes('Nantou') ? '南投' : '',
      questions: convertedQuestions,
    }
  }

  if (data?.questions && Array.isArray(data.questions)) {
    let questions = data.questions
    if (questions.length > 0) {
      const firstQuestion = questions[0]

      if (firstQuestion.correct_answer !== undefined && firstQuestion.options === undefined) {
        questions = convertTrueOrFalseFormat(questions)
      } else if (
        firstQuestion.options &&
        typeof firstQuestion.options === 'object' &&
        !Array.isArray(firstQuestion.options)
      ) {
        questions = questions.map(convertMultipleChoiceFormat)
      } else if (
        firstQuestion.correct_answer !== undefined &&
        firstQuestion.correctAnswer === undefined &&
        Array.isArray(firstQuestion.options)
      ) {
        questions = questions.map((q) => {
          const { correct_answer, explanation, ...rest } = q
          let correctAnswerIndex = correct_answer
          if (typeof correct_answer === 'number' && correct_answer > 0) {
            correctAnswerIndex = correct_answer - 1
          }
          return {
            ...rest,
            correctAnswer: correctAnswerIndex,
            ...(explanation ? { explanation } : {}),
          }
        })
      }
    }

    return {
      ...data,
      questions,
    }
  }

  return data
}
