import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnalyticsTracker } from './components/AnalyticsTracker';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { PurchaseModalProvider } from './context/PurchaseModalContext';
import { SkillsProvider } from './context/SkillsContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage, RefundPolicyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { SkillDetailPage } from './pages/SkillDetailPage';
import { SkillsPage } from './pages/SkillsPage';

const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((mod) => ({ default: mod.AdminPage }))
);

export function App() {
  return (
    <BrowserRouter>
      <SkillsProvider>
        <PurchaseModalProvider>
          <AnalyticsTracker />
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-[#07090D] text-[#F8FAFC]">
            <Navbar />
            <main className="flex-1">
              <Suspense
                fallback={
                  <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-400">
                    Loading...
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/skills" element={<SkillsPage />} />
                  <Route
                    path="/skills/mythology-reel-creation"
                    element={<SkillDetailPage fixedSlug="mythology-reel-creation" />}
                  />
                  <Route
                    path="/skills/blender-story-shorts"
                    element={<SkillDetailPage fixedSlug="blender-story-shorts" />}
                  />
                  <Route
                    path="/skills/faceless-shorts"
                    element={<SkillDetailPage fixedSlug="faceless-shorts" />}
                  />
                  <Route path="/skills/:slug" element={<SkillDetailPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/faq" element={<FAQPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/refund-policy" element={<RefundPolicyPage />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </PurchaseModalProvider>
      </SkillsProvider>
    </BrowserRouter>
  );
}

export default App;
