import React, { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  CheckCircle2,
  Calculator,
  Compass,
  Building2,
} from 'lucide-react';

export default function PropertyModal({ property, onClose, theme = 'light' }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [downPaymentPct, setDownPaymentPct] = useState(30);
  const [interestRate, setInterestRate] = useState(5.4);
  const [termYears, setTermYears] = useState(30);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', date: '' });

  const isLight = theme === 'light';

  useEffect(() => {
    setImgIdx(0);
    setSubmitted(false);
  }, [property]);

  useEffect(() => {
    if (!property) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [property, onClose]);

  if (!property) return null;

  const images = property.images || [];
  const activeImg = images[imgIdx] || images[0];

  const principal = property.priceNumeric * (1 - downPaymentPct / 100);
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = termYears * 12;
  const monthlyPayment =
    monthlyRate > 0
      ? (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
        (Math.pow(1 + monthlyRate, numPayments) - 1)
      : principal / numPayments;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-lg"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border shadow-[0_32px_110px_rgba(0,0,0,0.65)] ${
          isLight
            ? 'border-[#161618]/10 bg-[#faf8f4] text-[#161618]'
            : 'border-white/15 bg-[#121418] text-[#f6f4ef]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="fixed sm:absolute right-4 sm:right-6 top-4 sm:top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-md transition hover:bg-[#b6914d]"
          aria-label="Close Residence Details"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Multi-Source Gallery Carousel */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-black">
          <img
            src={activeImg.url}
            alt={activeImg.label}
            className="h-full w-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

          <button
            type="button"
            onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:bg-[#b6914d]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setImgIdx((i) => (i + 1) % images.length)}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:bg-[#b6914d]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3.5 sm:bottom-4 left-4 sm:left-5 right-4 sm:right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="rounded-full border border-[#e3c287]/50 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e3c287] backdrop-blur-md">
                {activeImg.source}
              </span>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-white">{activeImg.label}</p>
            </div>
            <div className="flex gap-1.5 sm:gap-2">
              {images.map((img, i) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`h-10 w-12 sm:h-12 sm:w-16 overflow-hidden rounded-lg border-2 transition ${
                    i === imgIdx
                      ? 'border-[#e3c287] scale-105'
                      : 'border-white/25 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.label} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 p-5 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9e7b3b]">
                <span className="flex items-center gap-1">
                  <Compass className="h-3.5 w-3.5" />
                  {property.coordinates}
                </span>
                <span>·</span>
                <span>Built {property.yearBuilt}</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium">
                {property.title}
              </h2>
              <p
                className={`mt-1 flex items-center gap-1.5 text-sm ${
                  isLight ? 'text-[#646059]' : 'text-white/65'
                }`}
              >
                <MapPin className="h-4 w-4 text-[#b6914d]" />
                {property.location}
              </p>
            </div>

            <div
              className={`grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border p-4 ${
                isLight
                  ? 'border-[#161618]/10 bg-white'
                  : 'border-white/10 bg-white/[0.03]'
              }`}
            >
              <div>
                <p
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    isLight ? 'text-[#646059]' : 'text-white/50'
                  }`}
                >
                  Valuation
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#9e7b3b]">
                  {property.price}
                </p>
              </div>
              <div>
                <p
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    isLight ? 'text-[#646059]' : 'text-white/50'
                  }`}
                >
                  Rooms
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                  <BedDouble className="h-4 w-4 text-[#b6914d]" /> {property.beds} /{' '}
                  <Bath className="h-4 w-4 text-[#b6914d]" /> {property.baths}
                </p>
              </div>
              <div>
                <p
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    isLight ? 'text-[#646059]' : 'text-white/50'
                  }`}
                >
                  Interior
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                  <Maximize2 className="h-4 w-4 text-[#b6914d]" /> {property.sqft} sq ft
                </p>
              </div>
              <div>
                <p
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    isLight ? 'text-[#646059]' : 'text-white/50'
                  }`}
                >
                  Architect
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-medium">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-[#b6914d]" /> {property.architect}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e7b3b]">
                Architectural Narrative
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  isLight ? 'text-[#4e4b45]' : 'text-white/75'
                }`}
              >
                {property.description}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e7b3b]">
                Signature Features
              </h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {property.highlights.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                      isLight
                        ? 'border-[#161618]/10 bg-white text-[#2f2d29]'
                        : 'border-white/10 bg-white/[0.02] text-white/80'
                    }`}
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b6914d]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-5">
            <div
              className={`rounded-2xl border p-5 ${
                isLight ? 'border-[#161618]/10 bg-white' : 'border-white/10 bg-[#181b21]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-[#b6914d]" />
                <h3 className="font-mono text-xs uppercase tracking-[0.18em]">
                  Private Banking Estimator
                </h3>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <div
                    className={`flex justify-between ${
                      isLight ? 'text-[#646059]' : 'text-white/70'
                    }`}
                  >
                    <span>Down Payment</span>
                    <span className="font-mono font-semibold text-[#9e7b3b]">
                      {downPaymentPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="70"
                    step="5"
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[#b6914d]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={isLight ? 'text-[#646059]' : 'text-white/60'}>
                      Rate (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className={`mt-1 w-full rounded-lg border px-3 py-1.5 font-mono ${
                        isLight
                          ? 'border-[#161618]/15 bg-[#f7f5f0] text-[#161618]'
                          : 'border-white/15 bg-black/40 text-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={isLight ? 'text-[#646059]' : 'text-white/60'}>
                      Term (Yrs)
                    </label>
                    <select
                      value={termYears}
                      onChange={(e) => setTermYears(Number(e.target.value))}
                      className={`mt-1 w-full rounded-lg border px-3 py-1.5 font-mono ${
                        isLight
                          ? 'border-[#161618]/15 bg-[#f7f5f0] text-[#161618]'
                          : 'border-white/15 bg-black/40 text-white'
                      }`}
                    >
                      <option value={15}>15 Years</option>
                      <option value={20}>20 Years</option>
                      <option value={30}>30 Years</option>
                    </select>
                  </div>
                </div>
                <div className="mt-3 rounded-xl border border-[#b6914d]/35 bg-[#b6914d]/10 p-3 flex items-center justify-between">
                  <span className={isLight ? 'text-[#3c3934]' : 'text-white/75'}>
                    Est. Monthly Commitment
                  </span>
                  <span className="font-serif text-xl font-semibold text-[#9e7b3b]">
                    ${Math.round(monthlyPayment).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div
              className={`rounded-2xl border p-5 ${
                isLight ? 'border-[#161618]/10 bg-white' : 'border-white/10 bg-[#181b21]'
              }`}
            >
              <h3 className="font-serif text-xl font-medium">Arrange Private Viewing</h3>
              <p className={`mt-1 text-xs ${isLight ? 'text-[#646059]' : 'text-white/60'}`}>
                Confidential representation & private chauffeur transfer available.
              </p>

              {submitted ? (
                <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
                  <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-600" />
                  <p className="mt-2 text-sm font-medium">
                    Private Dossier & Viewing Requested
                  </p>
                  <p className={`mt-1 text-xs ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
                    Our Senior Partner will contact {formData.email || 'you'} within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:border-[#b6914d] focus:outline-none ${
                      isLight
                        ? 'border-[#161618]/15 bg-[#f7f5f0] text-[#161618] placeholder-[#8c877e]'
                        : 'border-white/15 bg-black/40 text-white placeholder-white/40'
                    }`}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Private Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:border-[#b6914d] focus:outline-none ${
                      isLight
                        ? 'border-[#161618]/15 bg-[#f7f5f0] text-[#161618] placeholder-[#8c877e]'
                        : 'border-white/15 bg-black/40 text-white placeholder-white/40'
                    }`}
                  />
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#b6914d]" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className={`w-full rounded-xl border pl-10 pr-3.5 py-2.5 text-xs focus:border-[#b6914d] focus:outline-none ${
                        isLight
                          ? 'border-[#161618]/15 bg-[#f7f5f0] text-[#161618]'
                          : 'border-white/15 bg-black/40 text-white'
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#b6914d] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#9e7b3b]"
                  >
                    Request Private Showing
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
