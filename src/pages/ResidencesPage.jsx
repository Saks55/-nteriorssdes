import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Heart, GitCompare, X, ArrowUpRight } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';

const CATEGORIES = ['All', 'Waterfront Villas', 'Penthouses', 'Architectural Estates', 'Alpine Retreats'];

export default function ResidencesPage({
  properties,
  theme,
  onSelectProperty,
  onPlayFilm,
  favorites,
  onToggleFavorite,
  initialSearch = '',
}) {
  const isLight = theme === 'light';
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState(initialSearch);
  const [minBeds, setMinBeds] = useState(0);
  const [maxPriceM, setMaxPriceM] = useState(50);
  const [sortBy, setSortBy] = useState('featured');
  const [compareIds, setCompareIds] = useState([]);

  const filtered = useMemo(() => {
    let list = properties.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const q = search.trim().toLowerCase();
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.architect.toLowerCase().includes(q);
      const bedsMatch = p.beds >= minBeds;
      const priceMatch = p.priceNumeric <= maxPriceM * 1_000_000;
      return catMatch && qMatch && bedsMatch && priceMatch;
    });

    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.priceNumeric - a.priceNumeric);
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
    return list;
  }, [properties, category, search, minBeds, maxPriceM, sortBy]);

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const compareItems = properties.filter((p) => compareIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9e7b3b]">
            Curated Portfolio · {filtered.length} Residences
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            Global Residences
          </h1>
          <p className={`mt-2 max-w-2xl text-sm ${isLight ? 'text-[#4e4b45]' : 'text-white/70'}`}>
            Filter by architectural typology, bedroom count, or valuation ceiling. Save favorites to your private shortlist or compare up to three estates side by side.
          </p>
        </div>
      </div>

      {/* Advanced Filter Bar */}
      <div
        className={`mt-8 rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isLight ? 'border-[#161618]/10 bg-white shadow-sm' : 'border-white/10 bg-[#14161b]'
        }`}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className={`pointer-events-none absolute left-3.5 top-3 h-4 w-4 ${isLight ? 'text-[#646059]' : 'text-white/45'}`} />
            <input
              type="text"
              placeholder="City, residence, architect..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full rounded-xl border pl-10 pr-4 py-2.5 text-xs focus:border-[#b6914d] focus:outline-none ${
                isLight
                  ? 'border-[#161618]/15 bg-[#f7f5f0] text-[#161618]'
                  : 'border-white/15 bg-black/30 text-white'
              }`}
            />
          </div>

          <div className={`flex items-center justify-between rounded-xl border px-3.5 py-2 text-xs ${isLight ? 'border-[#161618]/15 bg-[#f7f5f0]' : 'border-white/15 bg-black/30'}`}>
            <span className={isLight ? 'text-[#646059]' : 'text-white/60'}>Min Beds</span>
            <div className="flex gap-1">
              {[0, 4, 5, 6].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setMinBeds(b)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${
                    minBeds === b ? 'bg-[#b6914d] text-white' : 'hover:bg-black/5'
                  }`}
                >
                  {b === 0 ? 'Any' : `${b}+`}
                </button>
              ))}
            </div>
          </div>

          <div className={`flex flex-col justify-center rounded-xl border px-3.5 py-2 text-xs ${isLight ? 'border-[#161618]/15 bg-[#f7f5f0]' : 'border-white/15 bg-black/30'}`}>
            <div className="flex justify-between">
              <span className={isLight ? 'text-[#646059]' : 'text-white/60'}>Max Valuation</span>
              <span className="font-mono font-semibold text-[#9e7b3b]">${maxPriceM}M</span>
            </div>
            <input
              type="range"
              min="15"
              max="50"
              step="5"
              value={maxPriceM}
              onChange={(e) => setMaxPriceM(Number(e.target.value))}
              className="mt-1 w-full accent-[#b6914d]"
            />
          </div>

          <div className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs ${isLight ? 'border-[#161618]/15 bg-[#f7f5f0]' : 'border-white/15 bg-black/30'}`}>
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#9e7b3b]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-transparent text-xs focus:outline-none"
            >
              <option value="featured" className={isLight ? 'bg-white' : 'bg-[#14161b]'}>Curated Order</option>
              <option value="price-desc" className={isLight ? 'bg-white' : 'bg-[#14161b]'}>Valuation: High to Low</option>
              <option value="price-asc" className={isLight ? 'bg-white' : 'bg-[#14161b]'}>Valuation: Low to High</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pt-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'bg-[#b6914d] text-white'
                  : isLight
                  ? 'border border-[#161618]/12 bg-[#f7f5f0] text-[#4e4b45]'
                  : 'border border-white/10 bg-black/25 text-white/75'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid with Save & Compare Actions */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((property) => {
          const isFav = favorites.includes(property.id);
          const isCmp = compareIds.includes(property.id);
          return (
            <div key={property.id} className="relative">
              <PropertyCard
                theme={theme}
                property={property}
                onSelect={onSelectProperty}
                onPlayFilm={onPlayFilm}
              />
              <div className="mt-2.5 flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(property.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                    isFav
                      ? 'bg-[#b6914d]/15 text-[#9e7b3b]'
                      : isLight
                      ? 'text-[#646059] hover:text-[#161618]'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-[#b6914d] text-[#b6914d]' : ''}`} />
                  <span>{isFav ? 'Saved in Shortlist' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(property.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                    isCmp
                      ? 'bg-[#161618] text-white'
                      : isLight
                      ? 'text-[#646059] hover:text-[#161618]'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <GitCompare className="h-3.5 w-3.5" />
                  <span>{isCmp ? 'Comparing' : 'Compare'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Side-by-Side Compare Strip */}
      {compareItems.length > 0 && (
        <div
          className={`mt-10 rounded-3xl border p-5 sm:p-6 ${
            isLight ? 'border-[#b6914d]/35 bg-white shadow-lg' : 'border-[#c9a96e]/35 bg-[#14161b]'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-2xl font-medium">Side-by-Side Comparison</h3>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="flex items-center gap-1 text-xs text-[#9e7b3b] hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {compareItems.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 ${
                  isLight ? 'border-[#161618]/10 bg-[#f7f5f0]' : 'border-white/10 bg-black/30'
                }`}
              >
                <p className="font-serif text-xl font-medium">{item.title}</p>
                <p className="text-xs text-[#9e7b3b] font-semibold mt-0.5">{item.price}</p>
                <div className="mt-3 space-y-1 text-xs opacity-80">
                  <p>Location: {item.location}</p>
                  <p>Interior: {item.sqft} sq ft</p>
                  <p>Lot: {item.lotSize}</p>
                  <p>Rooms: {item.beds} Beds · {item.baths} Baths</p>
                  <p>Architect: {item.architect}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProperty(item)}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#9e7b3b]"
                >
                  Open Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
