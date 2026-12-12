import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import type { Language, PageRoute } from './constants/clinic';
import { TRANSLATIONS } from './i18n/translations';
import { AboutPage } from './pages/AboutPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';

function normalizePath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/services') return '/services';
  if (clean === '/a-propos') return '/a-propos';
  if (clean === '/rendez-vous') return '/rendez-vous';
  if (clean === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => normalizePath(window.location.pathname));
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('family_clinic_lang');
      if (saved === 'fr' || saved === 'ar' || saved === 'en') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'fr';
  });
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', t.dir);
    try {
      localStorage.setItem('family_clinic_lang', language);
    } catch {
      // Ignore storage access errors
    }
  }, [language, t.dir]);

  useEffect(() => {
    const titleMap: Record<PageRoute, string> = {
      '/': t.pageTitles.home,
      '/services': t.pageTitles.services,
      '/a-propos': t.pageTitles.about,
      '/rendez-vous': t.pageTitles.appointment,
      '/contact': t.pageTitles.contact,
    };
    document.title = titleMap[route];
  }, [route, t.pageTitles]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute, options?: { preselectedService?: string }) => {
      setPreselectedService(options?.preselectedService);
      if (nextRoute !== route) {
        window.history.pushState(null, '', nextRoute);
        setRoute(nextRoute);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route],
  );

  const footerSurface =
    route === '/rendez-vous' || route === '/contact' ? 'white' : 'low';

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        language={language}
        onLanguageChange={setLanguage}
        t={t}
      />

      <main className="flex-1 flex flex-col">
        {route === '/' && <HomePage onNavigate={navigate} t={t} />}
        {route === '/services' && <ServicesPage onNavigate={navigate} t={t} />}
        {route === '/a-propos' && <AboutPage onNavigate={navigate} t={t} />}
        {route === '/rendez-vous' && (
          <AppointmentPage
            onNavigate={navigate}
            preselectedService={preselectedService}
            t={t}
          />
        )}
        {route === '/contact' && <ContactPage t={t} />}
      </main>

      <Footer surface={footerSurface} onNavigate={navigate} t={t} />
    </div>
  );
}
