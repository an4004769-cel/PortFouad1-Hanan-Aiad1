import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AccessibilityGuide, Header, Footer } from './components';
import { HomePage, ServicesPage, ServiceDetailPage } from './pages';

function App() {
  const [language, setLanguage] = useState<'ar' | 'en'>(() => {
    // Check localStorage first
    const stored = localStorage.getItem('language');
    if (stored === 'ar' || stored === 'en') {
      return stored;
    }
    // Check browser language
    const browserLang = navigator.language.startsWith('ar') ? 'ar' : 'en';
    return browserLang;
  });

  // Update HTML dir attribute and localStorage when language changes
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    localStorage.setItem('language', language);
  }, [language]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header language={language} onLanguageChange={setLanguage} />
        <AccessibilityGuide language={language} />
        
        <Routes>
          <Route path="/" element={<HomePage language={language} />} />
          <Route path="/services" element={<ServicesPage language={language} />} />
          <Route path="/service/:serviceId" element={<ServiceDetailPage language={language} />} />
        </Routes>

        <div className="mt-auto">
          <Footer language={language} />
        </div>
      </div>
    </Router>
  );
}

export default App;
