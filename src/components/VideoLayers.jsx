import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  X,
  Film,
  Sparkles,
  Compass,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import AureliaCrest from './AureliaCrest';

const WELCOME_TEXT = 'WELCOME';

/**
 * Curated architectural reel slides built from verified property photography.
 */
function useCinemaSlides() {
  return useMemo(
    () =>
      PROPERTIES.slice(0, 5).map((prop, idx) => ({
        id: prop.id,
        chapter: `Reel 0${idx + 1}`,
        title: prop.title,
        location: prop.location,
        tagline: prop.tagline,
        image: prop.images[0]?.url,
        label: prop.images[0]?.label || prop.title,
      })),
    []
  );
}

/**
 * WelcomeVideoGate
 * Shown first when opening/clicking the website:
 * Displays a curated architectural backdrop & Aurelia crest, supports Light/Dark mode,
 * and on click types "WELCOME" in bold typing style before smoothly entering the site.
 */
export function WelcomeVideoGate({ visible, onEnterSite, theme = 'light', onToggleTheme }) {
  const typingTimerRef = useRef(null);
  const rafRef = useRef(null);
  const exitTimerRef = useRef(null);
  const [phase, setPhase] = useState('waiting'); // 'waiting' | 'entering' | 'exiting'
  const [progress, setProgress] = useState(0);
  const [typedWelcome, setTypedWelcome] = useState('');
  const isLight = theme === 'light';
  const heroImage = PROPERTIES[0]?.images[0]?.url;

  useEffect(() => {
    if (!visible) return;
    setPhase('waiting');
    setProgress(0);
    setTypedWelcome('');
    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, [visible]);

  const handleTriggerWelcome = () => {
    if (phase !== 'waiting') return;
    setPhase('entering');
    setTypedWelcome('');

    // Type "WELCOME" in bold letter-by-letter on click
    let charIndex = 0;
    typingTimerRef.current = setInterval(() => {
      charIndex += 1;
      setTypedWelcome(WELCOME_TEXT.slice(0, charIndex));
      if (charIndex >= WELCOME_TEXT.length) {
        clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }
    }, 115);

    // Animate progress bar over 2.4s then smoothly open website
    const start = performance.now();
    const duration = 2400;
    const tick = (now) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPhase('exiting');
        exitTimerRef.current = setTimeout(() => {
          onEnterSite();
        }, 750);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  if (!visible) return null;

  return (
    <div
      onClick={handleTriggerWelcome}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none transition-colors duration-300 ${
        isLight ? 'bg-[#f7f5f0] text-[#161618]' : 'bg-[#0b0c0e] text-[#f6f4ef]'
      } ${phase === 'exiting' ? 'animate-welcome-exit pointer-events-none' : ''}`}
    >
      {/* Architectural Backdrop Picture with Cinematic Motion */}
      {heroImage && (
        <img
          src={heroImage}
          alt="Aurelia Architectural Residence"
          className={`absolute inset-0 h-full w-full object-cover animate-ken-burns transition-opacity duration-1000 ${
            phase === 'entering'
              ? isLight
                ? 'opacity-45'
                : 'opacity-55'
              : isLight
              ? 'opacity-30'
              : 'opacity-40'
          }`}
        />
      )}

      {/* Theme-aware Luxury Scrim */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          isLight
            ? 'bg-gradient-to-b from-[#f7f5f0]/85 via-[#f7f5f0]/60 to-[#f7f5f0]/90'
            : 'bg-gradient-to-b from-[#0b0c0e]/85 via-[#0b0c0e]/60 to-[#0b0c0e]/95'
        }`}
      />

      {/* Background Watermark Crest */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="animate-logo-bg flex flex-col items-center justify-center">
          <AureliaCrest
            theme={theme}
            className="w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] md:w-[460px] md:h-[460px] opacity-25"
          />
        </div>
      </div>

      {/* Top Bar */}
      <div className="relative z-10 flex w-full max-w-6xl items-center justify-between px-6 pt-6">
        <div
          className={`flex items-center gap-2.5 rounded-full border px-4 py-1.5 backdrop-blur-md ${
            isLight
              ? 'border-[#161618]/15 bg-white/85 text-[#161618]'
              : 'border-white/15 bg-[#14161b]/85 text-[#f6f4ef]'
          }`}
        >
          <Compass className="h-4 w-4 text-[#9e7b3b]" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em]">
            Aurelia Private Estates
          </span>
        </div>

        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider backdrop-blur-md transition ${
                isLight
                  ? 'border-[#161618]/15 bg-white/85 text-[#161618] hover:border-[#9e7b3b]'
                  : 'border-white/15 bg-[#14161b]/85 text-[#f6f4ef] hover:border-[#c9a96e]'
              }`}
              title={`Switch to ${isLight ? 'Dark' : 'Light'} Mode`}
            >
              {isLight ? <Moon className="h-3.5 w-3.5 text-[#9e7b3b]" /> : <Sun className="h-3.5 w-3.5 text-[#c9a96e]" />}
              <span className="hidden sm:inline">{isLight ? 'Dark' : 'Light'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEnterSite();
            }}
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider backdrop-blur-md transition ${
              isLight
                ? 'border-[#161618]/20 bg-white/85 text-[#161618] hover:bg-[#161618] hover:text-white'
                : 'border-white/20 bg-[#14161b]/85 text-[#f6f4ef] hover:bg-[#c9a96e] hover:text-[#0b0c0e]'
            }`}
          >
            Skip Intro →
          </button>
        </div>
      </div>

      {/* Center Bold Typing WELCOME Typography */}
      <div className="relative z-10 my-auto flex flex-col items-center px-6 text-center">
        <span
          className={`mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1 font-mono text-[10px] sm:text-xs uppercase tracking-[0.26em] backdrop-blur-md shadow-sm ${
            isLight
              ? 'border-[#b6914d]/40 bg-white/85 text-[#9e7b3b]'
              : 'border-[#c9a96e]/40 bg-[#14161b]/85 text-[#e3c287]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {phase === 'waiting' ? 'Click Anywhere to Enter' : 'Entering Private Portfolio'}
        </span>

        {phase !== 'waiting' && (
          <h1
            aria-label="WELCOME"
            className={`min-h-[1.15em] font-serif text-6xl sm:text-8xl md:text-9xl font-bold uppercase tracking-[0.14em] ${
              isLight
                ? 'text-[#161618] drop-shadow-[0_8px_30px_rgba(255,255,255,0.9)]'
                : 'text-[#f6f4ef] drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)]'
            }`}
          >
            <span>{typedWelcome}</span>
            <span
              aria-hidden="true"
              className={`animate-typing-cursor ml-1 inline-block font-bold ${
                isLight ? 'text-[#9e7b3b]' : 'text-[#c9a96e]'
              }`}
            >
              |
            </span>
          </h1>
        )}

        <p
          className={`mt-3 font-mono text-xs sm:text-sm uppercase tracking-[0.32em] px-4 py-1 rounded-full backdrop-blur-sm ${
            isLight ? 'bg-white/75 text-[#161618]/85' : 'bg-[#14161b]/75 text-[#f6f4ef]/85'
          }`}
        >
          Aurelia · Architectural Residences
        </p>

        {phase === 'waiting' ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleTriggerWelcome();
            }}
            className={`mt-8 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] transition hover:scale-105 ${
              isLight
                ? 'bg-[#161618] text-white shadow-[0_14px_35px_rgba(22,22,24,0.28)] hover:bg-[#9e7b3b]'
                : 'bg-[#c9a96e] text-[#0b0c0e] shadow-[0_14px_35px_rgba(0,0,0,0.5)] hover:bg-[#e3c287]'
            }`}
          >
            <span>Enter Website</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <div className="mt-8 w-56 sm:w-72">
            <div
              className={`h-1.5 w-full overflow-hidden rounded-full backdrop-blur-sm ${
                isLight ? 'bg-[#161618]/15' : 'bg-white/20'
              }`}
            >
              <div
                className="h-full bg-gradient-to-r from-[#9e7b3b] via-[#dfc189] to-[#9e7b3b] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p
              className={`mt-2 font-mono text-[10px] uppercase tracking-[0.24em] ${
                isLight ? 'text-[#161618]/75' : 'text-white/80'
              }`}
            >
              Opening Residences...
            </p>
          </div>
        )}
      </div>

      {/* Bottom Indicator */}
      <div className="relative z-10 pb-6 text-center">
        <p
          className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
            isLight ? 'text-[#161618]/70' : 'text-white/75'
          }`}
        >
          Tap anywhere to play welcome &amp; open website
        </p>
      </div>
    </div>
  );
}

/**
 * OpeningVideoBackdrop
 * Cinematic architectural photography reel with smooth crossfades, Ken Burns motion,
 * chapter controls, and theme-aware framing.
 */
export function OpeningVideoBackdrop({ theme = 'light' }) {
  const slides = useCinemaSlides();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const isLight = theme === 'light';

  useEffect(() => {
    if (!isPlaying || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPlaying, slides.length]);

  const current = slides[activeIdx] || slides[0];

  const goPrev = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-2xl border transition-colors ${
        isLight
          ? 'border-[#161618]/10 bg-[#e9e4da] shadow-[0_20px_50px_rgba(22,22,24,0.09)]'
          : 'border-white/10 bg-[#111317] shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
      }`}
    >
      {/* Crossfading Architectural Photography */}
      {slides.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.title}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            isPlaying ? 'animate-ken-burns' : ''
          } ${idx === activeIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25" />

      {/* Top HUD */}
      <div className="absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 backdrop-blur-md">
          <span
            className={`h-2 w-2 rounded-full ${
              isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
            }`}
          />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white">
            Opening Film · {isPlaying ? 'Live' : 'Paused'}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/20 bg-black/55 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={goPrev}
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15"
            title="Previous Residence"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying((p) => !p);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#e3c287] transition hover:bg-white/15"
            title={isPlaying ? 'Pause Reel' : 'Play Reel'}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={goNext}
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15"
            title="Next Residence"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Caption & Chapter Dots */}
      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e3c287]">
            Aurelia Cinema {current?.chapter} · {current?.location}
          </p>
          <p className="mt-0.5 text-sm sm:text-base font-medium text-white">
            {current?.title} — {current?.label}
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 pb-1">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx(idx);
              }}
              aria-label={`View ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIdx ? 'w-5 bg-[#e3c287]' : 'w-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * ClickExperienceModal
 * Interactive curated architectural showcase modal triggered from the Film button or cards.
 */
export function ClickExperienceModal({ open, onClose, theme = 'light' }) {
  const slides = useCinemaSlides();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const isLight = theme === 'light';

  useEffect(() => {
    if (!open) return;
    setActiveIdx(0);
    setIsPlaying(true);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !isPlaying || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [open, isPlaying, slides.length]);

  if (!open) return null;

  const current = slides[activeIdx] || slides[0];
  const progress = ((activeIdx + 1) / slides.length) * 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-xl animate-fadeIn"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-4xl overflow-hidden rounded-t-3xl sm:rounded-3xl border shadow-[0_30px_100px_rgba(0,0,0,0.65)] ${
          isLight
            ? 'border-[#161618]/15 bg-[#faf8f4] text-[#161618]'
            : 'border-[#c9a96e]/35 bg-[#111317] text-[#f6f4ef]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div
          className={`flex items-center justify-between border-b px-4 sm:px-5 py-3.5 ${
            isLight ? 'border-[#161618]/10' : 'border-white/10'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b6914d]/15 text-[#9e7b3b]">
              <Film className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]">
                Interactive Architectural Showcase
              </p>
              <h3 className="text-xs sm:text-sm font-medium">
                Aurelia Private Collection — Curated Reel
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                isLight
                  ? 'border-[#161618]/15 bg-white hover:bg-black/5'
                  : 'border-white/15 bg-white/5 hover:bg-white/10'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 text-[#9e7b3b]" />
              ) : (
                <Play className="h-3.5 w-3.5 text-[#9e7b3b]" />
              )}
              <span className="hidden xs:inline">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isLight
                  ? 'border-[#161618]/15 bg-white text-[#161618] hover:bg-[#161618] hover:text-white'
                  : 'border-white/15 bg-white/5 text-white/80 hover:bg-[#c9a96e] hover:text-[#0b0c0e]'
              }`}
              aria-label="Close Showcase"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Visual Stage */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          {slides.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                isPlaying ? 'animate-ken-burns' : ''
              } ${idx === activeIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />
          ))}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

          {/* Prev / Next Controls */}
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80"
            aria-label="Previous Chapter"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % slides.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80"
            aria-label="Next Chapter"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Caption */}
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e3c287]">
              {current?.chapter} · {current?.location}
            </p>
            <h4 className="mt-1 font-serif text-2xl sm:text-3xl font-medium">
              {current?.title}
            </h4>
            <p className="mt-1 text-xs sm:text-sm text-white/80 max-w-xl">
              {current?.tagline}
            </p>
          </div>

          {/* Progress bar */}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
            <div
              className="h-full bg-[#c9a96e] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Footer */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 text-xs ${
            isLight ? 'text-[#646059]' : 'text-white/60'
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#9e7b3b]" />
            <span>Aurelia Private Collection · {slides.length} Featured Residences</span>
          </div>
          <div className="flex items-center gap-1.5">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] transition ${
                  idx === activeIdx
                    ? 'bg-[#b6914d] text-white'
                    : isLight
                    ? 'bg-black/5 text-[#646059] hover:bg-black/10'
                    : 'bg-white/10 text-white/60 hover:bg-white/20'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
