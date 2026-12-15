import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, TrendingUp, ArrowRight } from 'lucide-react';
import { PRIVATE_SERVICES } from '../data/pagesData';

export default function ServicesPage({ theme, onNavigate }) {
  const isLight = theme === 'light';
  const [investmentM, setInvestmentM] = useState(25);
  const [holdYears, setHoldYears] = useState(7);
  const [annualAppreciation, setAnnualAppreciation] = useState(6.2);

  const projectedValue = investmentM * Math.pow(1 + annualAppreciation / 100, holdYears);
  const netGain = projectedValue - investmentM;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn space-y-14">
      <div className="max-w-3xl">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${
            isLight
              ? 'border-[#b6914d]/35 bg-white text-[#9e7b3b]'
              : 'border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Aurelia Private Advisory</span>
        </div>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium tracking-tight">
          Bespoke <span className="italic text-[#9e7b3b]">Private Services</span>
        </h1>
        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
          Beyond brokerage, Aurelia serves as a discreet architectural, aviation, and wealth-structuring partner for global principals and family offices.
        </p>
      </div>

      {/* 4 Service Pillars */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PRIVATE_SERVICES.map((svc) => (
          <div
            key={svc.id}
            className={`rounded-3xl border p-6 sm:p-8 ${
              isLight ? 'border-[#161618]/10 bg-white shadow-sm' : 'border-white/10 bg-[#14161b]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9e7b3b]">
                Service {svc.code}
              </span>
              <span className="font-serif text-2xl text-[#b6914d]/50">{svc.code}</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-medium">{svc.title}</h2>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#9e7b3b]">
              {svc.subtitle}
            </p>
            <p className={`mt-3 text-sm leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
              {svc.description}
            </p>
            <ul className="mt-5 space-y-2 border-t border-[#b6914d]/20 pt-4">
              {svc.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2 text-xs">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b6914d]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Interactive Trophy Asset Appreciation Model */}
      <div
        className={`rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
          isLight ? 'border-[#b6914d]/30 bg-white shadow-md' : 'border-[#c9a96e]/30 bg-[#14161b]'
        }`}
      >
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-[#9e7b3b]">
            <TrendingUp className="h-5 w-5" />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">
              Family Office Modeling
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium">
            Trophy Estate Appreciation Simulator
          </h2>
          <p className={`text-sm leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
            Model long-term capital preservation across supply-constrained coastal, alpine, and prime urban enclaves.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 rounded-full bg-[#b6914d] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#9e7b3b]"
          >
            <span>Consult Private Office</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`lg:col-span-6 rounded-2xl border p-5 sm:p-6 space-y-4 ${
            isLight ? 'border-[#161618]/10 bg-[#f7f5f0]' : 'border-white/10 bg-black/35'
          }`}
        >
          <div>
            <div className="flex justify-between text-xs">
              <span>Initial Acquisition</span>
              <span className="font-mono font-semibold text-[#9e7b3b]">${investmentM}M</span>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={investmentM}
              onChange={(e) => setInvestmentM(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#b6914d]"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs">
              <span>Holding Horizon</span>
              <span className="font-mono font-semibold text-[#9e7b3b]">{holdYears} Years</span>
            </div>
            <input
              type="range"
              min="3"
              max="15"
              step="1"
              value={holdYears}
              onChange={(e) => setHoldYears(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#b6914d]"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs">
              <span>Annual Compound Appreciation</span>
              <span className="font-mono font-semibold text-[#9e7b3b]">{annualAppreciation}%</span>
            </div>
            <input
              type="range"
              min="3"
              max="10"
              step="0.2"
              value={annualAppreciation}
              onChange={(e) => setAnnualAppreciation(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#b6914d]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-xl border border-[#b6914d]/30 bg-[#b6914d]/10 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider opacity-70">
                Projected Valuation
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#9e7b3b]">
                ${projectedValue.toFixed(1)}M
              </p>
            </div>
            <div className="rounded-xl border border-[#b6914d]/30 bg-[#b6914d]/10 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider opacity-70">
                Est. Capital Gain
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#9e7b3b]">
                +${netGain.toFixed(1)}M
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
