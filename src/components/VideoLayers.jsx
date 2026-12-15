import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, X, Film, Sparkles, Compass, ArrowRight } from 'lucide-react';

/**
 * WelcomeVideoGate
 * Shown first when opening/clicking the website:
 * Plays an animated full-screen video with bold "WELCOME" typography and the Aurelia background logo,
 * then smoothly opens the website.
 */
export function WelcomeVideoGate({ visible, onEnterSite }) {
  const videoRef = useRef(null);
  const [phase, setPhase] = useState('waiting'); // 'waiting' | 'entering' | 'exiting'
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    setPhase('waiting');
    setProgress(0);
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.muted = true;
      vid.play().catch(() => {});
    }
  }, [visible]);

  const handleTriggerWelcome = () => {
    if (phase !== 'waiting') return;
    setPhase('entering');

    const vid = videoRef.current;
    if (vid) {
      vid.muted = false;
      setMuted(false);
      vid.play().catch(() => {
        vid.muted = true;
        setMuted(true);
      });
    }

    // Animate progress bar over 2.2s then smoothly open website
    const start = performance.now();
    const duration = 2200;
    const tick = (now) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setPhase('exiting');
        setTimeout(() => {
          onEnterSite();
        }, 750);
      }
    };
    requestAnimationFrame(tick);
  };

  if (!visible) return null;

  return (
    <div
      onClick={handleTriggerWelcome}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#f7f5f0] cursor-pointer select-none ${
        phase === 'exiting' ? 'animate-welcome-exit pointer-events-none' : ''
      }`}
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src="/videos/click-experience.mp4"
        autoPlay
        loop
        muted={muted}
        playsInline
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
          phase === 'entering' ? 'scale-105 opacity-95' : 'scale-100 opacity-75'
        }`}
      />

      {/* Soft Luxury Light-Gold Scrim */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f7f5f0]/80 via-[#f7f5f0]/45 to-[#161618]/80" />

      {/* Background Watermark Logo (User Uploaded Aurelia Logo + Crest) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="animate-logo-bg flex flex-col items-center justify-center">
          <img
            src="/images/aurelia-logo.png"
            alt="Aurelia Private Estates Background Logo"
            className="w-[290px] sm:w-[440px] md:w-[540px] object-contain opacity-30 mix-blend-multiply drop-shadow-sm"
          />
        </div>
      </div>

      {/* Top Bar */}
      <div className="relative z-10 flex w-full max-w-6xl items-center justify-between px-6 pt-6">
        <div className="flex items-center gap-2.5 rounded-full border border-[#161618]/15 bg-white/80 px-4 py-1.5 backdrop-blur-md">
          <Compass className="h-4 w-4 text-[#9e7b3b]" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#161618]">
            Aurelia Private Estates
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEnterSite();
          }}
          className="rounded-full border border-[#161618]/20 bg-white/85 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#161618] backdrop-blur-md transition hover:bg-[#161618] hover:text-white"
        >
          Skip Intro →
        </button>
      </div>

      {/* Center Bold Animated WELCOME Typography */}
      <div className="relative z-10 my-auto flex flex-col items-center px-6 text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#b6914d]/40 bg-white/85 px-4 py-1 font-mono text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#9e7b3b] backdrop-blur-md shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          {phase === 'waiting' ? 'Click Anywhere to Enter' : 'Entering Private Portfolio'}
        </span>

        <h1 className="animate-welcome-bold font-serif text-6xl sm:text-8xl md:text-9xl font-bold uppercase tracking-[0.14em] text-[#161618] drop-shadow-[0_8px_30px_rgba(255,255,255,0.85)]">
          WELCOME
        </h1>

        <p className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-[0.32em] text-[#161618]/85 bg-white/65 px-4 py-1 rounded-full backdrop-blur-sm">
          Aurelia · Architectural Residences
        </p>

        {phase === 'waiting' ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleTriggerWelcome();
            }}
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#161618] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-[0_14px_35px_rgba(22,22,24,0.28)] transition hover:bg-[#9e7b3b] hover:scale-105"
          >
            <span>Enter Website</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <div className="mt-8 w-56 sm:w-72">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/40 backdrop-blur-sm">
              <div
                className="h-full bg-gradient-to-r from-[#9e7b3b] via-[#dfc189] to-[#9e7b3b] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-white drop-shadow">
              Opening Residences...
            </p>
          </div>
        )}
      </div>

      {/* Bottom Sound Indicator */}
      <div className="relative z-10 pb-6 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/85">
          Tap anywhere to play animated welcome &amp; open website
        </p>
      </div>
    </div>
  );
}

/**
 * OpeningVideoBackdrop
 * Plays the 2nd video (`/videos/opening-showcase.mp4`) automatically when the website opens.
 */
export function OpeningVideoBackdrop({ muted, onToggleMute, theme = 'light' }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const isLight = theme === 'light';

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = muted;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [muted]);

  const togglePlay = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-2xl border transition-colors ${
        isLight
          ? 'border-[#161618]/10 bg-[#e9e4da] shadow-[0_20px_50px_rgba(22,22,24,0.09)]'
          : 'border-white/10 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
      }`}
    >
      <video
        ref={videoRef}
        src="/videos/opening-showcase.mp4"
        autoPlay
        loop
        muted={muted}
        playsInline
        className="h-full w-full object-cover transition-transform duration-1000 scale-[1.02]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

      {/* Opening Video HUD */}
      <div className="absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white">
            Opening Film · Live
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15"
            title={isPlaying ? 'Pause Opening Video' : 'Play Opening Video'}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#e3c287] transition hover:bg-white/15"
            title={muted ? 'Unmute Opening Video' : 'Mute Opening Video'}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e3c287]">
            Aurelia Cinema Reel 01
          </p>
          <p className="mt-0.5 text-sm font-medium text-white">
            Architectural Living in Motion
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * ClickExperienceModal
 * Plays the 1st video (`/videos/click-experience.mp4`) when the user clicks on the website
 * or triggers the interactive cinema experience.
 */
export function ClickExperienceModal({ open, onClose, theme = 'light' }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const isLight = theme === 'light';

  useEffect(() => {
    if (!open) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    vid.muted = muted;
    const p = vid.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        vid.muted = true;
        setMuted(true);
        vid.play().catch(() => {});
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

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
                Interactive Click Showcase
              </p>
              <h3 className="text-xs sm:text-sm font-medium">
                Aurelia Private Collection — Curated Film
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                if (videoRef.current) videoRef.current.muted = next;
              }}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                isLight
                  ? 'border-[#161618]/15 bg-white hover:bg-black/5'
                  : 'border-white/15 bg-white/5 hover:bg-white/10'
              }`}
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 text-[#9e7b3b]" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#9e7b3b]" />
              )}
              <span className="hidden xs:inline">{muted ? 'Unmute' : 'Sound On'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isLight
                  ? 'border-[#161618]/15 bg-white text-[#161618] hover:bg-[#161618] hover:text-white'
                  : 'border-white/15 bg-white/5 text-white/80 hover:bg-[#c9a96e] hover:text-[#0b0c0e]'
              }`}
              aria-label="Close Video Showcase"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Video Stage */}
        <div className="relative aspect-video w-full bg-black">
          <video
            ref={videoRef}
            src="/videos/click-experience.mp4"
            playsInline
            loop
            muted={muted}
            onTimeUpdate={(e) => {
              const vid = e.currentTarget;
              if (vid.duration) {
                setProgress((vid.currentTime / vid.duration) * 100);
              }
            }}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-1 bg-black/25">
            <div
              className="h-full bg-gradient-to-r from-[#9e7b3b] to-[#dfc189] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Footer CTA */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 ${
            isLight ? 'bg-[#f2efe8]' : 'bg-[#0d0f13]'
          }`}
        >
          <div
            className={`flex items-center gap-2 text-xs ${
              isLight ? 'text-[#646059]' : 'text-white/65'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#9e7b3b]" />
            <span>Triggered on your interaction · Tap outside to continue</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto rounded-full bg-[#b6914d] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#9e7b3b]"
          >
            Explore Residences
          </button>
        </div>
      </div>
    </div>
  );
}
