import React from 'react';
import { Box, Layers, Compass, Sparkles } from 'lucide-react';
import ThreeArchitectScene from '../components/ThreeArchitectScene';
import { ARCHITECTURAL_MATERIALS } from '../data/pagesData';

export default function ArchitecturePage({ theme }) {
  const isLight = theme === 'light';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn space-y-12">
      <div className="max-w-3xl">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${
            isLight
              ? 'border-[#b6914d]/35 bg-white text-[#9e7b3b]'
              : 'border-[#c9a96e]/35 bg-[#c9a96e]/10 text-[#e3c287]'
          }`}
        >
          <Box className="h-3.5 w-3.5" />
          <span>3D Spatial Engineering & Materiality</span>
        </div>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-medium tracking-tight">
          The Aurelia <span className="italic text-[#9e7b3b]">3D Pavilion Studio</span>
        </h1>
        <p className={`mt-3 text-sm sm:text-base leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
          Inspect our signature cantilevered residence prototype in real-time WebGL 3D. Orbit around travertine terraces, switch between Daylight and Midnight illumination, and explore the raw materials behind every Aurelia commission.
        </p>
      </div>

      {/* Full-Width Interactive 3D Canvas */}
      <div className="h-[380px] sm:h-[540px] lg:h-[600px] w-full">
        <ThreeArchitectScene theme={theme} />
      </div>

      {/* Architectural Principles */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            icon: Compass,
            title: 'Solar & Horizon Alignment',
            text: 'Every pavilion is oriented using solar-path modeling so morning light warms limestone suites while cantilevered eaves shade afternoon glass.',
          },
          {
            icon: Layers,
            title: 'Post-Tensioned Cantilevers',
            text: 'Recessed steel cores allow upper living volumes to project up to 32 feet over cliffs and reflecting pools without perimeter columns.',
          },
          {
            icon: Sparkles,
            title: 'Museum-Grade Acoustics',
            text: 'Triple-laminated low-iron Vitrocsa glass and floating stone floors achieve near-silent 26 dBA interior tranquility.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className={`rounded-2xl border p-6 ${
                isLight ? 'border-[#161618]/10 bg-white shadow-sm' : 'border-white/10 bg-[#14161b]'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b6914d]/15 text-[#9e7b3b]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium">{item.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
                {item.text}
              </p>
            </div>
          );
        })}
      </div>

      {/* Material Palette */}
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]">
          Material Archive
        </p>
        <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium">
          Provenance & Finishes
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURAL_MATERIALS.map((mat) => (
            <div
              key={mat.name}
              className={`rounded-2xl border p-5 ${
                isLight ? 'border-[#161618]/10 bg-white shadow-sm' : 'border-white/10 bg-[#14161b]'
              }`}
            >
              <div
                className="h-16 w-full rounded-xl border border-black/10"
                style={{ backgroundColor: mat.swatch }}
              />
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9e7b3b]">
                {mat.origin}
              </p>
              <h3 className="mt-1 font-serif text-xl font-medium">{mat.name}</h3>
              <p className="mt-1 font-mono text-[11px] opacity-75">{mat.spec}</p>
              <p className={`mt-2.5 text-xs leading-relaxed ${isLight ? 'text-[#4e4b45]' : 'text-white/65'}`}>
                {mat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
