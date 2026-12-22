import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Film,
  Box,
  ArrowRight,
  Globe2,
  ShieldCheck,
  Award,
  X,
  Compass,
  Sun,
  Moon,
  Menu,
  Home,
  PhoneCall,
  Heart,
  MapPin,
  BookOpen,
} from 'lucide-react';
import ThreeArchitectScene from './components/ThreeArchitectScene';
import { OpeningVideoBackdrop, ClickExperienceModal, WelcomeVideoGate } from './components/VideoLayers';
import PropertyCard from './components/PropertyCard';
import PropertyModal from './components/PropertyModal';
import { PROPERTIES, GALLERY_SOURCES } from './data/properties';

import ResidencesPage from './pages/ResidencesPage';
import ArchitecturePage from './pages/ArchitecturePage';
import DestinationsPage from './pages/DestinationsPage';
import ServicesPage from './pages/ServicesPage';
import JournalPage from './pages/JournalPage';
import AboutPage from './pages/AboutPage';

const NAV_PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'residences', label: 'Residences' },
  { id: 'architecture', label: '3D Studio' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'services', label: 'Services' },
  { id: 'journal', label: 'Journal' },
  { id: 'about', label: 'Private Office' },
];

export default function App() {
  // Light theme by default, with 2-mode Light/Dark switcher
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('aurelia_theme') || 'light';
    } catch {
      return 'light';
    }
  });
  const isLight = theme === 'light';

  useEffect(() => {
    try {
      localStorage.setItem('aurelia_theme', theme);
    } catch {
      // ignore storage errors
    }
    document.documentElement.style.backgroundColor = isLight ? '#f7f5f0' : '#0b0c0e';
    document.documentElement.style.colorScheme = isLight ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', !isLight);
  }, [theme, isLight]);

  const toggleTheme = (e) => {
    if (e) e.stopPropagation();
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Multi-page hash routing
  const [activePage, setActivePage] = useState(() => {
    const hash = window.location.hash.replace('#/', '').replace('#', '');
    return NAV_PAGES.some((p) => p.id === hash) ? hash : 'home';
  });

  const [regionSearch, setRegionSearch] = useState('');

  const navigateTo = (pageId) => {
    setActivePage(pageId);
    window.location.hash = pageId === 'home' ? '#/' : `#/${pageId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (NAV_PAGES.some((p) => p.id === hash)) {
        setActivePage(hash);
      } else if (!hash) {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Welcome video gate shown first on opening/clicking the website
  const [welcomeGateOpen, setWelcomeGateOpen] = useState(true);

  // Video 1 (Click-triggered) & Video 2 (Opening auto-play)
  const [openingMuted, setOpeningMuted] = useState(true);
  const [clickVideoOpen, setClickVideoOpen] = useState(false);

  // Mobile drawer & Shortlist drawer
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shortlistOpen, setShortlistOpen] = useState(false);

  // Favorites / Shortlist persisted in localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem('aurelia_favorites');
      return raw ? JSON.parse(raw) : ['villa-solaris-malibu'];
    } catch {
      return ['villa-solaris-malibu'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('aurelia_favorites', JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Hero stage view mode: 'split' | '3d' | 'video'
  const [heroStageMode, setHeroStageMode] = useState('split');

  // Lightbox & Property dossier modal
  const [lightboxItem, setLightboxItem] = useState(null);
  const [activeProperty, setActiveProperty] = useState(null);

  const openClickFilm = (e) => {
    if (e) e.stopPropagation();
    setClickVideoOpen(true);
  };

  const savedProperties = PROPERTIES.filter((p) => favorites.includes(p.id));

  return (
    <div
      className={`min-h-screen pb-20 md:pb-0 transition-colors duration-300 selection:bg-[#b6914d] selection:text-white ${
        isLight ? 'bg-[#f7f5f0] text-[#161618]' : 'bg-[#0b0c0e] text-[#f6f4ef]'
      }`}
    >
      {/* Top International Private Office Strip */}
      <div
        className={`hidden sm:block border-b text-[10px] font-mono uppercase tracking-[0.24em] transition-colors ${
          isLight
            ? 'border-[#161618]/8 bg-[#efeae0] text-[#646059]'
            : 'border-white/10 bg-[#08090b] text-white/55'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 lg:px-8">
          <span>Geneva · Beverly Hills · Manhattan · Lake Como · Kyoto</span>
          <span className="text-[#9e7b3b]">Private Client Advisory · Off-Market Access</span>
        </div>
      </div>

      {/* Premium Sticky Frosted Navbar */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
          isLight
            ? 'border-[#161618]/10 bg-[#f7f5f0]/88 shadow-[0_6px_30px_rgba(22,22,24,0.05)]'
            : 'border-white/10 bg-[#0b0c0e]/85 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Crest */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 group shrink-0 text-left"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                isLight
                  ? 'border-[#b6914d]/45 bg-white text-[#9e7b3b] shadow-sm group-hover:bg-[#b6914d] group-hover:text-white'
                  : 'border-[#c9a96e]/50 bg-[#c9a96e]/10 text-[#c9a96e] group-hover:bg-[#c9a96e] group-hover:text-[#0b0c0e]'
              }`}
            >
              <Compass className="h-4 w-4" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] leading-none block">
                AURELIA
              </span>
              <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.28em] text-[#9e7b3b]">
                Private Estates
              </span>
            </div>
          </button>

          {/* Centered Floating Pill Navigation (Desktop) */}
          <nav
            className={`hidden xl:flex items-center gap-0.5 rounded-full border px-2 py-1.5 text-xs font-medium tracking-wide ${
              isLight
                ? 'border-[#161618]/10 bg-white/85 text-[#4e4b45] shadow-sm'
                : 'border-white/10 bg-white/[0.04] text-white/80'
            }`}
          >
            {NAV_PAGES.map((page) => {
              const active = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => navigateTo(page.id)}
                  className={`rounded-full px-3.5 py-1.5 transition ${
                    active
                      ? 'bg-[#b6914d] text-white shadow-sm'
                      : isLight
                      ? 'hover:bg-[#f7f5f0] hover:text-[#9e7b3b]'
                      : 'hover:bg-white/10 hover:text-[#e3c287]'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: 2-Mode Theme Switcher + Shortlist + Film + Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* 2-Mode Light / Dark Switcher */}
            <div
              className={`flex items-center rounded-full border p-0.5 ${
                isLight
                  ? 'border-[#161618]/12 bg-white shadow-sm'
                  : 'border-white/15 bg-white/[0.05]'
              }`}
              role="group"
              aria-label="Theme Switcher"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setTheme('light');
                }}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition ${
                  isLight
                    ? 'bg-[#b6914d] text-white shadow-sm'
                    : 'text-white/60 hover:text-white'
                }`}
                title="Light Theme"
              >
                <Sun className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Light</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setTheme('dark');
                }}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition ${
                  !isLight
                    ? 'bg-[#c9a96e] text-[#0b0c0e] shadow-sm'
                    : 'text-[#646059] hover:text-[#161618]'
                }`}
                title="Dark Theme"
              >
                <Moon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Dark</span>
              </button>
            </div>

            {/* Saved Shortlist Drawer Trigger */}
            <button
              type="button"
              onClick={() => setShortlistOpen(true)}
              className={`relative flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition ${
                isLight
                  ? 'border-[#161618]/12 bg-white text-[#161618] hover:border-[#b6914d]'
                  : 'border-white/15 bg-white/5 text-white hover:border-[#c9a96e]'
              }`}
              title="Saved Shortlist"
            >
              <Heart className={`h-3.5 w-3.5 ${favorites.length > 0 ? 'fill-[#b6914d] text-[#b6914d]' : ''}`} />
              <span className="hidden sm:inline font-mono text-[11px]">{favorites.length}</span>
            </button>

            <button
              type="button"
              onClick={openClickFilm}
              className={`hidden md:flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                isLight
                  ? 'border-[#b6914d]/40 bg-white text-[#9e7b3b] hover:bg-[#b6914d] hover:text-white'
                  : 'border-[#c9a96e]/40 bg-[#c9a96e]/10 text-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#0b0c0e]'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Film</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('about')}
              className={`hidden sm:inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                isLight
                  ? 'bg-[#161618] text-white hover:bg-[#9e7b3b]'
                  : 'bg-[#f6f4ef] text-[#0b0c0e] hover:bg-[#c9a96e]'
              }`}
            >
              Inquire
            </button>

            {/* Mobile / Tablet Menu Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMobileMenuOpen(true);
              }}
              className={`flex xl:hidden h-9 w-9 items-center justify-center rounded-full border transition ${
                isLight
                  ? 'border-[#161618]/15 bg-white text-[#161618]'
                  : 'border-white/15 bg-white/5 text-white'
              }`}
              aria-label="Open Navigation Menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Glassmorphic Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`fixed inset-0 z-50 flex flex-col justify-between p-6 backdrop-blur-2xl animate-fadeIn overflow-y-auto ${
            isLight ? 'bg-[#f7f5f0]/96 text-[#161618]' : 'bg-[#0b0c0e]/96 text-[#f6f4ef]'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Compass className="h-5 w-5 text-[#9e7b3b]" />
              <span className="font-serif text-xl font-semibold tracking-[0.14em]">AURELIA</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                isLight ? 'border-[#161618]/15 bg-white' : 'border-white/15 bg-white/5'
              }`}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-6 flex flex-col gap-3.5 font-serif text-2xl sm:text-3xl font-medium">
            {NAV_PAGES.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => navigateTo(page.id)}
                className={`text-left border-b border-[#b6914d]/20 pb-2.5 transition ${
                  activePage === page.id ? 'text-[#9e7b3b]' : 'hover:text-[#9e7b3b]'
                }`}
              >
                {page.label}
              </button>
            ))}
          </nav>

          <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between rounded-2xl border border-[#b6914d]/25 p-3.5">
              <span className="text-xs font-mono uppercase tracking-wider">Appearance</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-2 rounded-full bg-[#b6914d] px-4 py-1.5 text-xs font-semibold text-white"
              >
                {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                <span>Switch to {isLight ? 'Dark' : 'Light'}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={(e) => {
                setMobileMenuOpen(false);
                setWelcomeGateOpen(true);
              }}
              className="w-full rounded-full bg-[#161618] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Replay Welcome Video
            </button>
          </div>
        </div>
      )}

      {/* PAGE ROUTER */}
      <main>
        {activePage === 'home' && (
          <>
            {/* Hero & Dual Stage (Opening Video + 3D Three.js Architectural Pavilion) */}
            <section
              className={`relative overflow-hidden border-b pt-7 pb-12 sm:pt-12 sm:pb-16 ${
                isLight ? 'border-[#161618]/10' : 'border-white/10'
              }`}
            >
              <div
                className={`pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[130px] ${
                  isLight ? 'bg-[#b6914d]/15' : 'bg-[#c9a96e]/10'
                }`}
              />

              <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
                  <div className="max-w-3xl">
                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] ${
                        isLight
                          ? 'border-[#b6914d]/35 bg-white text-[#9e7b3b] shadow-sm'
                          : 'border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Architectural Real Estate · 3D &amp; Cinema</span>
                    </div>
                    <h1 className="mt-3.5 font-serif text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.03] tracking-tight">
                      Sculpted Sanctuaries <br />
                      <span className="italic text-[#9e7b3b]">Beyond the Horizon.</span>
                    </h1>
                    <p
                      className={`mt-3.5 max-w-2xl text-sm sm:text-base leading-relaxed ${
                        isLight ? 'text-[#4e4b45]' : 'text-white/70'
                      }`}
                    >
                      An invitation-only portfolio of museum-grade coastal villas, sky penthouses, and alpine monoliths across seven curated chapters.
                    </p>
                  </div>

                  {/* Stage Switcher */}
                  <div
                    className={`flex items-center gap-1 rounded-full border p-1 self-start lg:self-end overflow-x-auto no-scrollbar max-w-full ${
                      isLight
                        ? 'border-[#161618]/10 bg-white shadow-sm'
                        : 'border-white/10 bg-[#14161b]'
                    }`}
                  >
                    {[
                      { id: 'split', label: 'Split Stage', icon: Sparkles },
                      { id: '3d', label: '3D Pavilion', icon: Box },
                      { id: 'video', label: 'Opening Film', icon: Film },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setHeroStageMode(tab.id)}
                          className={`flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-2 text-xs font-medium whitespace-nowrap transition ${
                            heroStageMode === tab.id
                              ? 'bg-[#b6914d] text-white shadow-sm'
                              : isLight
                              ? 'text-[#646059] hover:text-[#161618]'
                              : 'text-white/70 hover:text-white'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Stage Grid */}
                <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
                  {(heroStageMode === 'split' || heroStageMode === 'video') && (
                    <div
                      className={`${
                        heroStageMode === 'video'
                          ? 'lg:col-span-12 h-[340px] sm:h-[500px]'
                          : 'lg:col-span-5 h-[280px] sm:h-[440px] lg:h-[500px]'
                      }`}
                    >
                      <OpeningVideoBackdrop
                        theme={theme}
                        muted={openingMuted}
                        onToggleMute={() => setOpeningMuted((m) => !m)}
                      />
                    </div>
                  )}

                  {(heroStageMode === 'split' || heroStageMode === '3d') && (
                    <div
                      className={`${
                        heroStageMode === '3d'
                          ? 'lg:col-span-12 h-[380px] sm:h-[520px]'
                          : 'lg:col-span-7 h-[340px] sm:h-[440px] lg:h-[500px]'
                      }`}
                    >
                      <ThreeArchitectScene theme={theme} />
                    </div>
                  )}
                </div>

                {/* Editorial Metrics Strip */}
                <div
                  className={`mt-7 sm:mt-10 grid grid-cols-2 gap-4 rounded-2xl border p-4 sm:p-5 sm:grid-cols-4 ${
                    isLight
                      ? 'border-[#161618]/10 bg-white shadow-[0_10px_30px_rgba(22,22,24,0.05)]'
                      : 'border-white/10 bg-[#121419]/80'
                  }`}
                >
                  {[
                    { label: 'Curated Portfolio', value: '$2.4B+', icon: Globe2 },
                    { label: 'Verified Sources', value: '24+ Archives', icon: Award },
                    { label: 'Private Discretion', value: 'Off-Market', icon: ShieldCheck },
                    { label: 'Interactive Stage', value: 'WebGL 3D', icon: Box },
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="flex items-center gap-3">
                        <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-[#b6914d]/30 bg-[#b6914d]/10 text-[#9e7b3b]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-serif text-lg sm:text-2xl font-semibold leading-tight">
                            {stat.value}
                          </p>
                          <p
                            className={`font-mono text-[9px] sm:text-[10px] uppercase tracking-wider ${
                              isLight ? 'text-[#646059]' : 'text-white/55'
                            }`}
                          >
                            {stat.label}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Featured Residences Preview */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]">
                    Flagship Selection
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium">
                    Signature Residences
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('residences')}
                  className="inline-flex items-center gap-2 self-start rounded-full border border-[#b6914d]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#9e7b3b] transition hover:bg-[#b6914d] hover:text-white"
                >
                  <span>Explore All {PROPERTIES.length} Residences</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {PROPERTIES.slice(0, 3).map((property) => (
                  <PropertyCard
                    key={property.id}
                    theme={theme}
                    property={property}
                    onSelect={(p) => setActiveProperty(p)}
                    onPlayFilm={openClickFilm}
                  />
                ))}
              </div>
            </section>

            {/* Explore All 6 Dedicated Pages Hub */}
            <section
              className={`border-t py-12 sm:py-16 ${
                isLight ? 'border-[#161618]/10 bg-[#efeae0]/65' : 'border-white/10 bg-[#0e1014]'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]">
                  Curated Chapters
                </p>
                <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium">
                  Explore Aurelia Worlds
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      page: 'residences',
                      title: 'Global Residences',
                      desc: 'Filter, save to shortlist, and compare waterfront villas, penthouses, and alpine estates.',
                      icon: Home,
                    },
                    {
                      page: 'architecture',
                      title: '3D Pavilion Studio',
                      desc: 'Full-screen interactive WebGL 3D architectural model and material provenance.',
                      icon: Box,
                    },
                    {
                      page: 'destinations',
                      title: 'Prime Destinations',
                      desc: 'Six global enclaves from Malibu and Manhattan to Lake Como and Karuizawa.',
                      icon: MapPin,
                    },
                    {
                      page: 'services',
                      title: 'Private Advisory',
                      desc: 'Off-market mandates, aviation logistics, collector vaults, and appreciation modeling.',
                      icon: ShieldCheck,
                    },
                    {
                      page: 'journal',
                      title: 'Journal & Lookbook',
                      desc: 'Architectural essays and 12 curated multi-source photography plates.',
                      icon: BookOpen,
                    },
                    {
                      page: 'about',
                      title: 'Legacy & Private Office',
                      desc: 'Meet our Geneva, Milan, and Tokyo senior partners or request a confidential briefing.',
                      icon: Award,
                    },
                  ].map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.page}
                        type="button"
                        onClick={() => navigateTo(card.page)}
                        className={`group text-left rounded-2xl border p-6 transition hover:-translate-y-1 ${
                          isLight
                            ? 'border-[#161618]/10 bg-white shadow-sm hover:border-[#b6914d]/50'
                            : 'border-white/10 bg-[#14161b] hover:border-[#c9a96e]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b6914d]/15 text-[#9e7b3b]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <ArrowRight className="h-4 w-4 text-[#9e7b3b] transition-transform group-hover:translate-x-1" />
                        </div>
                        <h3 className="mt-4 font-serif text-2xl font-medium">{card.title}</h3>
                        <p className={`mt-1.5 text-xs leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/65'}`}>
                          {card.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'residences' && (
          <ResidencesPage
            properties={PROPERTIES}
            theme={theme}
            onSelectProperty={setActiveProperty}
            onPlayFilm={openClickFilm}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            initialSearch={regionSearch}
          />
        )}

        {activePage === 'architecture' && <ArchitecturePage theme={theme} />}

        {activePage === 'destinations' && (
          <DestinationsPage
            theme={theme}
            onExploreRegion={(region) => {
              setRegionSearch(region);
              navigateTo('residences');
            }}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage theme={theme} onNavigate={navigateTo} />
        )}

        {activePage === 'journal' && (
          <JournalPage theme={theme} onOpenLightbox={setLightboxItem} />
        )}

        {activePage === 'about' && (
          <AboutPage theme={theme} onOpenClickFilm={openClickFilm} />
        )}
      </main>

      {/* Multi-Page Footer */}
      <footer
        className={`border-t py-10 text-xs ${
          isLight ? 'border-[#161618]/10 text-[#646059]' : 'border-white/10 text-white/50'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <p className="font-serif text-base tracking-wider text-[#9e7b3b]">
              AURELIA PRIVATE ESTATES
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-widest">
              Geneva · Beverly Hills · Manhattan · Lake Como · Verbier · Kyoto
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 font-mono text-[11px] uppercase tracking-wider">
            {NAV_PAGES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => navigateTo(p.id)}
                className="hover:text-[#9e7b3b] transition"
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-mono text-[11px]">
            © {new Date().getFullYear()} Aurelia Private Estates
          </p>
        </div>
      </footer>

      {/* Realistic Mobile App Sticky Bottom Dock */}
      <nav
        aria-label="Mobile Quick Navigation"
        className={`fixed bottom-3 left-3 right-3 z-40 flex md:hidden items-center justify-around rounded-2xl border px-2 py-2 backdrop-blur-xl shadow-[0_12px_35px_rgba(0,0,0,0.18)] ${
          isLight
            ? 'border-[#161618]/12 bg-white/92 text-[#161618]'
            : 'border-white/15 bg-[#121418]/92 text-[#f6f4ef]'
        }`}
      >
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${
            activePage === 'home' ? 'text-[#9e7b3b]' : ''
          }`}
        >
          <Home className="h-4 w-4 text-[#9e7b3b]" />
          <span>Home</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('residences')}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${
            activePage === 'residences' ? 'text-[#9e7b3b]' : ''
          }`}
        >
          <MapPin className="h-4 w-4 text-[#9e7b3b]" />
          <span>Estates</span>
        </button>
        <button
          type="button"
          onClick={openClickFilm}
          className="flex flex-col items-center gap-0.5 rounded-xl bg-[#b6914d] px-3.5 py-1.5 text-[10px] font-semibold text-white shadow-sm"
        >
          <Film className="h-4 w-4" />
          <span>Film</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('architecture')}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${
            activePage === 'architecture' ? 'text-[#9e7b3b]' : ''
          }`}
        >
          <Box className="h-4 w-4 text-[#9e7b3b]" />
          <span>3D</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('about')}
          className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${
            activePage === 'about' ? 'text-[#9e7b3b]' : ''
          }`}
        >
          <PhoneCall className="h-4 w-4 text-[#9e7b3b]" />
          <span>Office</span>
        </button>
      </nav>

      {/* Saved Shortlist Slide-Over Drawer */}
      {shortlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          onClick={() => setShortlistOpen(false)}
        >
          <div
            className={`h-full w-full max-w-md overflow-y-auto border-l p-6 shadow-2xl ${
              isLight ? 'border-[#161618]/10 bg-[#faf8f4] text-[#161618]' : 'border-white/15 bg-[#121418] text-white'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#b6914d]/20 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]">
                  Private Collection
                </p>
                <h3 className="font-serif text-2xl font-medium">
                  Saved Shortlist ({savedProperties.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShortlistOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b6914d]/30"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {savedProperties.length === 0 ? (
                <p className="text-sm opacity-65 py-8 text-center">
                  No residences saved yet. Tap Save on any property in the Residences page.
                </p>
              ) : (
                savedProperties.map((item) => (
                  <div
                    key={item.id}
                    className={`flex gap-3 rounded-2xl border p-3 ${
                      isLight ? 'border-[#161618]/10 bg-white' : 'border-white/10 bg-black/30'
                    }`}
                  >
                    <img
                      src={item.images[0].url}
                      alt={item.title}
                      className="h-20 w-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-serif text-lg font-medium truncate">{item.title}</h4>
                      <p className="text-xs opacity-65 truncate">{item.location}</p>
                      <p className="mt-1 font-serif text-base font-semibold text-[#9e7b3b]">
                        {item.price}
                      </p>
                      <div className="mt-2 flex gap-3 text-[11px]">
                        <button
                          type="button"
                          onClick={() => {
                            setShortlistOpen(false);
                            setActiveProperty(item);
                          }}
                          className="font-semibold text-[#9e7b3b] hover:underline"
                        >
                          Inspect
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(item.id)}
                          className="opacity-60 hover:opacity-100"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 0. Animated Welcome Video Gate with Bold WELCOME + Background Logo */}
      <WelcomeVideoGate
        visible={welcomeGateOpen}
        onEnterSite={() => setWelcomeGateOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* 1st Video: Click-Triggered Cinema Modal */}
      <ClickExperienceModal
        theme={theme}
        open={clickVideoOpen}
        onClose={() => setClickVideoOpen(false)}
      />

      {/* Property Detail Dossier Modal */}
      <PropertyModal
        theme={theme}
        property={activeProperty}
        onClose={() => setActiveProperty(null)}
      />

      {/* Multi-Source Gallery Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className={`relative max-w-4xl w-full overflow-hidden rounded-3xl border ${
              isLight ? 'border-[#161618]/15 bg-white text-[#161618]' : 'border-white/15 bg-[#121418] text-white'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#b6914d]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxItem.url}
              alt={lightboxItem.title}
              className="max-h-[72vh] w-full object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]">
                  Source: {lightboxItem.source}
                </p>
                <h3 className="mt-1 font-serif text-2xl">{lightboxItem.title}</h3>
                <p className={`text-xs ${isLight ? 'text-[#646059]' : 'text-white/65'}`}>
                  {lightboxItem.location}
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-xs ${
                  isLight ? 'border-[#161618]/15 text-[#4e4b45]' : 'border-white/15 text-white/75'
                }`}
              >
                {lightboxItem.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
