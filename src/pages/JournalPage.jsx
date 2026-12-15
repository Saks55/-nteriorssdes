import React, { useState } from 'react';
import { BookOpen, ArrowUpRight, X } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/pagesData';
import { GALLERY_SOURCES } from '../data/properties';

const GALLERY_CATS = ['All', 'Exteriors', 'Living Spaces', 'Culinary', 'Suites', 'Pools & Grounds'];

export default function JournalPage({ theme, onOpenLightbox }) {
  const isLight = theme === 'light';
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState('All');

  const plates =
    galleryFilter === 'All'
      ? GALLERY_SOURCES
      : GALLERY_SOURCES.filter((g) => g.category === galleryFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn space-y-16">
      {/* Editorial Header */}
      <div className="max-w-3xl">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${
            isLight
              ? 'border-[#b6914d]/35 bg-white text-[#9e7b3b]'
              : 'border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Aurelia Quarterly &amp; Visual Archive</span>
        </div>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium tracking-tight">
          Journal &amp; <span className="italic text-[#9e7b3b]">Multi-Source Lookbook</span>
        </h1>
        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
          Architectural essays on cantilevered engineering, alpine materiality, and quiet urban luxury—paired with our full multi-source photographic archive.
        </p>
      </div>

      {/* Essays Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {JOURNAL_ARTICLES.map((art) => (
          <article
            key={art.id}
            onClick={() => setSelectedArticle(art)}
            className={`group cursor-pointer overflow-hidden rounded-3xl border transition hover:-translate-y-1 ${
              isLight ? 'border-[#161618]/10 bg-white shadow-sm' : 'border-white/10 bg-[#14161b]'
            }`}
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={art.image}
                alt={art.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#9e7b3b]">
                <span>{art.category}</span>
                <span>{art.readTime}</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-medium leading-snug group-hover:text-[#9e7b3b] transition-colors">
                {art.title}
              </h2>
              <p className={`mt-2 text-xs leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/65'}`}>
                {art.excerpt}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[#b6914d]/15 pt-3 text-xs">
                <span className="opacity-70">{art.date}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#9e7b3b]">
                  Read Essay <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full Multi-Source Lookbook */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]">
              12 Curated Plates · Credited Sources
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-medium">
              Architectural Lookbook
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {GALLERY_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryFilter(cat)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  galleryFilter === cat
                    ? isLight
                      ? 'bg-[#161618] text-white'
                      : 'bg-[#f6f4ef] text-[#0b0c0e]'
                    : isLight
                    ? 'border border-[#161618]/12 bg-white text-[#4e4b45]'
                    : 'border border-white/10 bg-white/[0.03] text-white/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plates.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className={`group relative overflow-hidden rounded-2xl border cursor-pointer ${
                isLight ? 'border-[#161618]/10 bg-white shadow-sm' : 'border-white/10 bg-[#14161b]'
              } ${idx % 5 === 0 ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'}`}
            >
              <img
                src={item.url}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e3c287]">
                    {item.source}
                  </span>
                  <h3 className="mt-0.5 font-serif text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/75">{item.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-6 backdrop-blur-lg"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border p-6 sm:p-8 ${
              isLight ? 'border-[#161618]/10 bg-[#faf8f4] text-[#161618]' : 'border-white/15 bg-[#121418] text-white'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#b6914d]/30 hover:bg-[#b6914d] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e7b3b]">
              {selectedArticle.category} · {selectedArticle.readTime}
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium">
              {selectedArticle.title}
            </h2>
            <p className="mt-2 text-xs opacity-70">
              By {selectedArticle.author} · {selectedArticle.date}
            </p>
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="mt-5 aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed opacity-90">
              {selectedArticle.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
