import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { TechnologiesPage } from './pages/TechnologiesPage';
import { ProcessPage } from './pages/ProcessPage';
import { PricingPage } from './pages/PricingPage';
import { CareersPage } from './pages/CareersPage';
import { ApplicationFormPage } from './pages/ApplicationFormPage';
import { BookConsultationPage } from './pages/BookConsultationPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardsPage } from './pages/DashboardsPage';
import { SupportCenterPage } from './pages/SupportCenterPage';
import { BlogPage } from './pages/BlogPage';
import {
  PrivacyPolicyPage,
  TermsPage,
  CookiesPage,
  SitemapPage,
  NotFoundPage
} from './pages/LegalPages';

export function App() {
  const [activeRoute, setActiveRoute] = useState('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedJobToApply, setSelectedJobToApply] = useState(null);

  // Sync route with URL hash for true multi-page history navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (hash) {
        setActiveRoute(hash);
      } else {
        setActiveRoute('home');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (route) => {
    window.location.hash = `#/${route}`;
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyJob = (job) => {
    setSelectedJobToApply(job);
    navigate('apply');
  };

  const renderCurrentView = () => {
    switch (activeRoute) {
      case 'home':
        return <HomePage navigate={navigate} />;
      case 'about':
        return <AboutPage navigate={navigate} />;
      case 'services':
        return <ServicesPage navigate={navigate} />;
      case 'solutions':
        return <SolutionsPage navigate={navigate} />;
      case 'portfolio':
      case 'case-studies':
        return <PortfolioPage navigate={navigate} />;
      case 'technologies':
        return <TechnologiesPage navigate={navigate} />;
      case 'process':
        return <ProcessPage navigate={navigate} />;
      case 'pricing':
        return <PricingPage navigate={navigate} />;
      case 'careers':
        return <CareersPage navigate={navigate} onApplyJob={handleApplyJob} />;
      case 'apply':
        return <ApplicationFormPage selectedJob={selectedJobToApply} navigate={navigate} />;
      case 'book-consultation':
        return <BookConsultationPage navigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      case 'dashboards':
        return <DashboardsPage />;
      case 'support':
        return <SupportCenterPage />;
      case 'blog':
      case 'resources':
        return <BlogPage />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      case 'cookies':
        return <CookiesPage />;
      case 'sitemap':
        return <SitemapPage navigate={navigate} />;
      case '404':
        return <NotFoundPage navigate={navigate} />;
      default:
        return <NotFoundPage navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-[#e1e2e7] flex flex-col relative font-sans">
      {/* Subtle Noise Overlay */}
      <div className="noise-overlay" />

      {/* Global Navigation Bar */}
      <Navbar
        activeRoute={activeRoute}
        navigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {renderCurrentView()}
      </main>

      {/* Global Footer */}
      <Footer navigate={navigate} />

      {/* Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        navigate={navigate}
      />
    </div>
  );
}

export default App;
