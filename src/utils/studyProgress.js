const WRONG_KEY = 'taxiquiz_wrong_notebook_v1'
const STATS_KEY = 'taxiquiz_progress_stats_v1'

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function getWrongNotebook() {
  if (typeof localStorage === 'undefined') return []
  return safeParse(localStorage.getItem(WRONG_KEY), [])
}

export function saveWrongQuestions(questions, answers, quizConfig) {
  if (typeof localStorage === 'undefined') return
  const existing = getWrongNotebook()
  const byKey = new Map(existing.map((item) => [item.key, item]))

  questions.forEach((q) => {
    if (answers[q.id] === q.correctAnswer) return
    const key = `${quizConfig.category}|${quizConfig.type}|${quizConfig.region || ''}|${q.id}`
    byKey.set(key, {
      key,
      id: q.id,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation || '',
      category: quizConfig.category,
      type: quizConfig.type,
      region: quizConfig.region || '',
      savedAt: new Date().toISOString(),
    })
  })

  localStorage.setItem(WRONG_KEY, JSON.stringify([...byKey.values()]))
}

export function removeWrongQuestion(key) {
  if (typeof localStorage === 'undefined') return
  const next = getWrongNotebook().filter((item) => item.key !== key)
  localStorage.setItem(WRONG_KEY, JSON.stringify(next))
}

export function clearWrongNotebook() {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(WRONG_KEY)
}

export function getProgressStats() {
  if (typeof localStorage === 'undefined') {
    return { sessions: [], totals: { answered: 0, correct: 0 } }
  }
  return safeParse(localStorage.getItem(STATS_KEY), {
    sessions: [],
    totals: { answered: 0, correct: 0 },
  })
}

export function recordQuizSession({ quizConfig, total, correct, timed }) {
  if (typeof localStorage === 'undefined') return
  const stats = getProgressStats()
  stats.sessions.unshift({
    at: new Date().toISOString(),
    category: quizConfig.category,
    type: quizConfig.type,
    region: quizConfig.region || '',
    total,
    correct,
    score: total ? Math.round((correct / total) * 100) : 0,
    timed: !!timed,
  })
  stats.sessions = stats.sessions.slice(0, 50)
  stats.totals.answered += total
  stats.totals.correct += correct
  localStorage.setItem(STATS_KEY, JSON.stringify(stats))
}

export function clearProgressStats() {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(STATS_KEY)
}
