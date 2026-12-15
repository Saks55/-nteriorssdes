import React, { useState } from 'react';
import { Award, MapPin, CheckCircle2, ArrowRight, Film } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../data/pagesData';

export default function AboutPage({ theme, onOpenClickFilm }) {
  const isLight = theme === 'light';
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn space-y-14">
      {/* Brand Heritage */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-4">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${
              isLight
                ? 'border-[#b6914d]/35 bg-white text-[#9e7b3b]'
                : 'border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span>Est. Geneva 2012 · Private Office</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            Stewards of <span className="italic text-[#9e7b3b]">Architectural Legacy</span>
          </h1>
          <p className={`text-sm sm:text-base leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
            Founded in Geneva, Aurelia Private Estates bridges museum-grade residential architecture with confidential wealth advisory. We represent fewer than 40 active mandates globally each year so every principal receives partner-level discretion.
          </p>
        </div>

        <div
          className={`lg:col-span-5 rounded-3xl border p-6 text-center ${
            isLight ? 'border-[#161618]/10 bg-white shadow-sm' : 'border-white/10 bg-[#14161b]'
          }`}
        >
          <img
            src="/images/aurelia-logo.png"
            alt="Aurelia Private Estates Crest"
            className="mx-auto h-20 object-contain"
          />
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e7b3b]">
            Geneva · Beverly Hills · Manhattan · Milan · Tokyo
          </p>
          <button
            type="button"
            onClick={onOpenClickFilm}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#b6914d]/50 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#9e7b3b] transition hover:bg-[#b6914d] hover:text-white"
          >
            <Film className="h-4 w-4" />
            <span>Watch Brand Film</span>
          </button>
        </div>
      </div>

      {/* Senior Leadership */}
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]">
          Senior Partners
        </p>
        <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium">
          Private Office Leadership
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {LEADERSHIP_TEAM.map((person) => (
            <div
              key={person.name}
              className={`overflow-hidden rounded-3xl border ${
                isLight ? 'border-[#161618]/10 bg-white shadow-sm' : 'border-white/10 bg-[#14161b]'
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={person.image}
                  alt={person.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]">
                  {person.office}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium">{person.name}</h3>
                <p className="text-xs font-medium opacity-75">{person.role}</p>
                <p className={`mt-3 text-xs leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/65'}`}>
                  {person.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Consultation */}
      <div
        className={`rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
          isLight ? 'border-[#b6914d]/30 bg-white shadow-md' : 'border-[#c9a96e]/25 bg-[#14161b]'
        }`}
      >
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium">
            Schedule a Confidential Briefing
          </h2>
          <p className={`text-sm ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
            Connect directly with our Geneva or Beverly Hills desks for off-market dossiers or architectural commissioning.
          </p>
          <div className="space-y-1.5 pt-2 text-xs opacity-80">
            <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#b6914d]" /> Rue du Rhône 42, 1204 Geneva</p>
            <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#b6914d]" /> 432 N Rodeo Dr, Beverly Hills</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="mt-3 font-serif text-2xl">Briefing Confirmed</h3>
              <p className="mt-1 text-xs opacity-75">
                Our Managing Partner will respond within 2 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className={`space-y-3 rounded-2xl border p-5 ${
                isLight ? 'border-[#161618]/10 bg-[#f7f5f0]' : 'border-white/10 bg-black/30'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  placeholder="Principal / Advisor Name"
                  className={`rounded-xl border px-4 py-3 text-xs focus:border-[#b6914d] focus:outline-none ${
                    isLight ? 'border-[#161618]/15 bg-white' : 'border-white/15 bg-[#121418] text-white'
                  }`}
                />
                <input
                  required
                  type="email"
                  placeholder="Confidential Email"
                  className={`rounded-xl border px-4 py-3 text-xs focus:border-[#b6914d] focus:outline-none ${
                    isLight ? 'border-[#161618]/15 bg-white' : 'border-white/15 bg-[#121418] text-white'
                  }`}
                />
              </div>
              <textarea
                rows={3}
                placeholder="Tell us about your acquisition criteria or off-market mandate..."
                className={`w-full rounded-xl border px-4 py-3 text-xs focus:border-[#b6914d] focus:outline-none ${
                  isLight ? 'border-[#161618]/15 bg-white' : 'border-white/15 bg-[#121418] text-white'
                }`}
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#b6914d] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#9e7b3b]"
              >
                <span>Submit Private Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
