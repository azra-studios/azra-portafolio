import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { LanguageProvider } from './hooks/useLanguage'
import { MotionProvider } from './hooks/useMotionPrefs'
import { ContactIntentProvider } from './hooks/useContactIntent'
import { CaseStudyProvider } from './hooks/useCaseStudy'
import { CvViewerProvider } from './hooks/useCvViewer'
import './styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <MotionProvider>
        <ContactIntentProvider>
          <CaseStudyProvider>
            <CvViewerProvider>
              <App />
            </CvViewerProvider>
          </CaseStudyProvider>
        </ContactIntentProvider>
      </MotionProvider>
    </LanguageProvider>
  </StrictMode>,
)
