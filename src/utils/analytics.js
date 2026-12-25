const GA_MEASUREMENT_ID = 'G-QL6P8GS0GW'

function getGtag() {
  if (typeof window === 'undefined') return null
  return window.gtag || null
}

export function trackPageView(pagePath, pageTitle) {
  const gtag = getGtag()
  if (!gtag) return

  gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    send_to: GA_MEASUREMENT_ID,
  })
}

export function trackQuizStart(params = {}) {
  const gtag = getGtag()
  if (!gtag) return

  gtag('event', 'quiz_start', {
    quiz_category: params.category || '',
    quiz_type: params.type || '',
    quiz_region: params.region || '',
    quiz_timed: params.timed ? 'yes' : 'no',
  })
}

export function trackQuizComplete(params = {}) {
  const gtag = getGtag()
  if (!gtag) return

  const passed = params.score >= 60

  gtag('event', 'quiz_complete', {
    quiz_category: params.category || '',
    quiz_type: params.type || '',
    quiz_region: params.region || '',
    quiz_timed: params.timed ? 'yes' : 'no',
    quiz_score: params.score ?? 0,
    quiz_passed: passed ? 'yes' : 'no',
    quiz_total_questions: params.totalQuestions ?? 0,
    quiz_correct_answers: params.correctAnswers ?? 0,
  })
}
