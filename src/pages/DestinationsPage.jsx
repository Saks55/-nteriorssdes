import React from 'react';
import { MapPin, Plane, Sun, ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../data/pagesData';

export default function DestinationsPage({ theme, onExploreRegion }) {
  const isLight = theme === 'light';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]">
          Global Enclaves · 6 Prime Regions
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-medium tracking-tight">
          Destinations of <span className="italic text-[#9e7b3b]">Rare Permanence</span>
        </h1>
        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
          From Malibu’s oceanfront bluffs to Swiss alpine ridges and Kyoto’s cedar forests, each Aurelia enclave is selected for privacy, private aviation proximity, and enduring architectural value.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {DESTINATIONS.map((dest) => (
          <article
            key={dest.id}
            className={`group overflow-hidden rounded-3xl border transition hover:-translate-y-1 ${
              isLight
                ? 'border-[#161618]/10 bg-white shadow-[0_12px_35px_rgba(22,22,24,0.06)]'
                : 'border-white/10 bg-[#14161b]'
            }`}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={dest.image}
                alt={dest.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
              <div className="absolute top-3.5 left-3.5 rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
                {dest.listingsCount} Active Mandates
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e3c287]">
                    {dest.country}
                  </p>
                  <h2 className="font-serif text-2xl font-medium">{dest.name}</h2>
                </div>
                <span className="font-serif text-lg font-semibold text-[#e3c287]">
                  {dest.avgValuation}
                </span>
              </div>
            </div>

            <div className="p-5 space-y-3">
              <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
                {dest.summary}
              </p>

              <div className={`space-y-1.5 border-t pt-3 text-xs ${isLight ? 'border-[#161618]/10 text-[#646059]' : 'border-white/10 text-white/65'}`}>
                <p className="flex items-center gap-2">
                  <Plane className="h-3.5 w-3.5 shrink-0 text-[#b6914d]" />
                  <span>{dest.aviation}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Sun className="h-3.5 w-3.5 shrink-0 text-[#b6914d]" />
                  <span>{dest.climate}</span>
                </p>
                <p className="flex items-center gap-2 font-mono text-[11px]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#b6914d]" />
                  <span>{dest.coordinates}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => onExploreRegion(dest.name.split('·')[0].trim())}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9e7b3b] hover:underline"
              >
                <span>View Residences in Region</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
