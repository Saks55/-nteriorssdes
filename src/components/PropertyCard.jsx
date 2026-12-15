import React, { useState } from 'react';
import { ArrowUpRight, BedDouble, Bath, Maximize2, MapPin, Film } from 'lucide-react';

export default function PropertyCard({ property, onSelect, onPlayFilm, theme = 'light' }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const isLight = theme === 'light';

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 7;
    const rx = (0.5 - y) * 7;
    setTilt({ rx, ry, gx: x * 100, gy: y * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    setActiveImgIdx(0);
  };

  const currentImage = property.images[activeImgIdx] || property.images[0];

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(property)}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border cursor-pointer transition-shadow duration-300 ${
        isLight
          ? 'border-[#161618]/10 bg-white shadow-[0_12px_35px_rgba(22,22,24,0.06)] hover:shadow-[0_24px_55px_rgba(22,22,24,0.12)]'
          : 'border-white/10 bg-[#14161b] shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
      }`}
    >
      {/* Dynamic 3D Specular Sheen */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(182,145,77,0.15), transparent 55%)`,
        }}
      />

      {/* Image Stage */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#e9e4da]">
        <img
          src={currentImage.url}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />

        {/* Category & Film Trigger */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/25 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
            {property.category}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPlayFilm();
            }}
            className="flex items-center gap-1.5 rounded-full border border-[#e3c287]/50 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-[#e3c287] backdrop-blur-md transition hover:bg-[#b6914d] hover:text-white"
            title="Play Interactive Cinema Tour"
          >
            <Film className="h-3 w-3" />
            <span>Film</span>
          </button>
        </div>

        {/* Multi-source thumbnail switcher */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {property.images.map((img, idx) => (
              <button
                key={img.url}
                type="button"
                onMouseEnter={() => setActiveImgIdx(idx)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImgIdx(idx);
                }}
                aria-label={`View ${img.label}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeImgIdx ? 'w-6 bg-[#e3c287]' : 'w-2 bg-white/50 hover:bg-white/85'
                }`}
              />
            ))}
          </div>
          <span className="rounded bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white/85 backdrop-blur-sm truncate max-w-[165px]">
            {currentImage.source}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={`font-serif text-xl sm:text-2xl font-medium tracking-tight transition-colors ${
                  isLight
                    ? 'text-[#161618] group-hover:text-[#9e7b3b]'
                    : 'text-[#f6f4ef] group-hover:text-[#e3c287]'
                }`}
              >
                {property.title}
              </h3>
              <p
                className={`mt-1 flex items-center gap-1.5 text-xs ${
                  isLight ? 'text-[#646059]' : 'text-[#9c968b]'
                }`}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#b6914d]" />
                <span className="truncate">{property.location}</span>
              </p>
            </div>
            <span className="shrink-0 font-serif text-lg sm:text-xl font-semibold text-[#9e7b3b]">
              {property.price}
            </span>
          </div>

          <p
            className={`mt-3 line-clamp-2 text-xs sm:text-sm leading-relaxed ${
              isLight ? 'text-[#4e4b45]' : 'text-white/70'
            }`}
          >
            {property.tagline}
          </p>
        </div>

        <div
          className={`mt-4 sm:mt-5 border-t pt-3.5 sm:pt-4 flex items-center justify-between text-xs ${
            isLight ? 'border-[#161618]/10 text-[#3c3934]' : 'border-white/10 text-white/75'
          }`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="flex items-center gap-1">
              <BedDouble className="h-3.5 w-3.5 text-[#b6914d]" />
              {property.beds}
            </span>
            <span className="flex items-center gap-1">
              <Bath className="h-3.5 w-3.5 text-[#b6914d]" />
              {property.baths}
            </span>
            <span className="flex items-center gap-1">
              <Maximize2 className="h-3.5 w-3.5 text-[#b6914d]" />
              {property.sqft} <span className="hidden xs:inline">sq ft</span>
            </span>
          </div>
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
              isLight
                ? 'border-[#161618]/15 text-[#161618] group-hover:border-[#b6914d] group-hover:bg-[#b6914d] group-hover:text-white'
                : 'border-white/15 text-white/80 group-hover:border-[#c9a96e] group-hover:bg-[#c9a96e] group-hover:text-[#0b0c0e]'
            }`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
