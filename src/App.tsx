import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { LenisProvider } from './components/layout/LenisProvider'
import { ScrollToTop } from './components/layout/ScrollToTop'

const HomePage = lazy(() => import('./pages/HomePage'))
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function App() {
  return (
    <LenisProvider>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-bg" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Old placeholder URL for the BlackBerry project. */}
          <Route path="/work/heuristic-evaluation" element={<Navigate to="/work/blackberry" replace />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </LenisProvider>
  )
}

export default App
