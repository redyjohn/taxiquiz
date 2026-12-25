import { useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { trackPageView } from './utils/analytics'
import Header from './components/Header'
import WelcomePage from './components/WelcomePage'
import HomePage from './components/HomePage'
import GuidePage from './components/GuidePage'
import NoticePage from './components/NoticePage'
import ArticleContent from './components/ArticleContent'
import QuizPage from './components/QuizPage'
import PrivacyPolicy from './components/PrivacyPolicy'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'
import TermsPage from './components/TermsPage'
import NotFoundPage from './components/NotFoundPage'
import StudyHubPage from './components/StudyHubPage'
import StudyChunkPage from './components/StudyChunkPage'
import WrongNotebookPage from './components/WrongNotebookPage'
import ProgressPage from './components/ProgressPage'
import Footer from './components/Footer'
import './App.css'
import './styles/ui.css'

function App() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    trackPageView(location.pathname, document.title)
  }, [location.pathname])

  return (
    <HelmetProvider>
      <div className="App">
        <Header />
        <div className="app-content">
          <Routes>
            <Route path="/" element={
              <WelcomePage onNavigate={(page) => navigate(page === 'welcome' ? '/' : `/${page}`)} />
            } />
            <Route path="/practice" element={
              <HomePage
                onStartQuiz={(config) => navigate('/quiz', { state: { config } })}
                onBack={() => navigate('/')}
              />
            } />
            <Route path="/read" element={
              <GuidePage onBack={() => navigate('/')} />
            } />
            <Route path="/guide" element={<NoticePage />} />
            <Route path="/guide/:slug" element={<ArticleContent />} />
            <Route path="/notice" element={<Navigate to="/guide" replace />} />
            <Route path="/quiz" element={
              <QuizPageWrapper onBack={() => navigate('/practice')} />
            } />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/study" element={<StudyHubPage />} />
            <Route path="/study/:bankId/:page" element={<StudyChunkPage />} />
            <Route path="/notebook" element={<WrongNotebookPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </HelmetProvider>
  )
}

function QuizPageWrapper({ onBack }) {
  const location = useLocation()
  const quizConfig = location?.state?.config

  if (!quizConfig) {
    return <Navigate to="/" replace />
  }

  return <QuizPage quizConfig={quizConfig} onBack={onBack} />
}

export default App
