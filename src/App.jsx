import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Products from './pages/Products';
import WhyChooseUs from './pages/WhyChooseUs';
import Testimonials from './pages/Testimonials';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import { DEFAULT_SITE_CONTENT } from './data/siteContent';

const STORAGE_KEY = 'dreamertechs_site_content_v1';

function mergeContent(base, incoming) {
  if (!incoming || typeof incoming !== 'object') return base;
  return {
    ...base,
    ...incoming,
    brand: { ...base.brand, ...(incoming.brand || {}) },
    theme: { ...(base.theme || {}), ...(incoming.theme || {}) },
    home: { ...base.home, ...(incoming.home || {}) },
    about: { ...base.about, ...(incoming.about || {}) },
    services: { ...base.services, ...(incoming.services || {}) },
    products: { ...base.products, ...(incoming.products || {}) },
    whyChooseUs: { ...base.whyChooseUs, ...(incoming.whyChooseUs || {}) },
    testimonials: { ...base.testimonials, ...(incoming.testimonials || {}) },
    blog: { ...base.blog, ...(incoming.blog || {}) },
    gallery: { ...base.gallery, ...(incoming.gallery || {}) },
  };
}

function App() {
  const [activePage, setActivePage] = useState('home');
  const [siteContent, setSiteContent] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? mergeContent(DEFAULT_SITE_CONTENT, JSON.parse(saved)) : DEFAULT_SITE_CONTENT;
    } catch {
      return DEFAULT_SITE_CONTENT;
    }
  });

  const theme = {
    primary: '#2563EB',
    secondary: '#0F172A',
    accent: '#06B6D4',
    background: '#FFFFFF',
    surface: '#F8FAFC',
    heading: '#0F172A',
    text: '#475569',
    navbar: '#FFFFFF',
    navbarText: '#0F172A',
    footer: '#F8FAFC',
    footerText: '#475569',
    ...(siteContent.theme || {}),
  };

  useEffect(() => {
    fetch('/site-content.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((remoteData) => {
        if (!remoteData) return;
        const localSaved = localStorage.getItem(STORAGE_KEY);
        if (!localSaved) {
          setSiteContent((prev) => mergeContent(prev, remoteData));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const handleSaveContent = (nextContent) => {
    const merged = mergeContent(DEFAULT_SITE_CONTENT, nextContent);
    setSiteContent(merged);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  };

  const handleResetContent = () => {
    setSiteContent(DEFAULT_SITE_CONTENT);
    localStorage.removeItem(STORAGE_KEY);
  };

  const renderPage = () => {
    if (activePage === 'admin') {
      return (
        <AdminPanel
          content={siteContent}
          onSaveContent={handleSaveContent}
          onResetContent={handleResetContent}
          onBackToSite={() => setActivePage('home')}
        />
      );
    }

    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} siteContent={siteContent} />;
      case 'about':
        return <About setActivePage={setActivePage} siteContent={siteContent} />;
      case 'services':
        return <Services setActivePage={setActivePage} siteContent={siteContent} />;
      case 'products':
        return <Products setActivePage={setActivePage} siteContent={siteContent} />;
      case 'why-us':
        return <WhyChooseUs setActivePage={setActivePage} siteContent={siteContent} />;
      case 'testimonials':
        return <Testimonials setActivePage={setActivePage} siteContent={siteContent} />;
      case 'blog':
        return <Blog setActivePage={setActivePage} siteContent={siteContent} />;
      case 'contact':
        return <Contact setActivePage={setActivePage} siteContent={siteContent} />;
      default:
        return <Home setActivePage={setActivePage} siteContent={siteContent} />;
    }
  };

  return (
    <div
      className={`site-shell min-h-screen flex flex-col font-sans ${activePage === 'admin' ? 'admin-view' : ''}`}
      style={{
        '--theme-primary': theme.primary,
        '--theme-secondary': theme.secondary,
        '--theme-accent': theme.accent,
        '--theme-background': theme.background,
        '--theme-surface': theme.surface,
        '--theme-heading': theme.heading,
        '--theme-text': theme.text,
        '--theme-navbar': theme.navbar,
        '--theme-navbar-text': theme.navbarText,
        '--theme-navbar-accent': '#2563EB',
        '--theme-footer': theme.footer,
        '--theme-footer-text': theme.footerText,
        backgroundColor: 'var(--theme-background)',
        color: 'var(--theme-text)',
      }}
    >
      <Navbar activePage={activePage} setActivePage={setActivePage} siteContent={siteContent} />
      <main className="grow">{renderPage()}</main>
      <Footer setActivePage={setActivePage} siteContent={siteContent} />
    </div>
  );
}

export default App;