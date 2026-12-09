import React, { useEffect, useMemo } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { CONTINENTS_DATA } from "../../data/continentData";
import { isContinentActive } from "../../config/developmentStatus";
import { ContinentAtlasMap } from "../../components/sections/RegionsSection/ContinentMaps";

const CONTINENT_SWITCHER = [
  { id: "asia", label: "Asia" },
  { id: "africa", label: "Africa" },
  { id: "europe", label: "Europe" },
  { id: "americas", label: "Americas" },
  { id: "middleeast", label: "Middle East" },
  { id: "indianocean", label: "Indian Ocean" },
];

const ContinentPage: React.FC = () => {
  const { continentId } = useParams<{ continentId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCountryId = searchParams.get("country");

  const continent =
    CONTINENTS_DATA[continentId?.toLowerCase() || "asia"] ||
    CONTINENTS_DATA["asia"];
  const isDev = !isContinentActive(continent.id);

  const selectedCountryId = continent.countries.some(
    (country) => country.id === requestedCountryId
  )
    ? requestedCountryId
    : null;

  const selectCountry = (countryId: string) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("country", countryId);
    setSearchParams(nextParams, { replace: true });
  };

  // Scroll to top whenever continentId changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [continent.id]);

  const selectedCountry = useMemo(() => {
    const matched = continent.countries.find((c) => c.id === selectedCountryId);
    if (matched) return matched;
    return (
      continent.countries.find((c) => c.id === "india") ||
      continent.countries[0]
    );
  }, [continent, selectedCountryId]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] overflow-x-hidden">
      {/* ─────────────────────────────────────────────────────────────
          01. FULL-BLEED CONTINENT HERO
      ───────────────────────────────────────────────────────────── */}
      <section className="relative h-[76vh] min-h-[540px] w-full overflow-hidden flex flex-col justify-end pb-14 sm:pb-20">
        <div className="absolute inset-0">
          <img
            src={continent.heroImage}
            alt={continent.name}
            className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A1E] via-[#0E1A1E]/45 to-black/45" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 md:px-12 lg:px-16 text-white">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Link
              to="/"
              className="text-[11px] font-sans-clean tracking-[0.2em] uppercase text-white/75 hover:text-[#C4A47C] transition-colors flex items-center gap-1.5"
            >
              <span>←</span> World Atlas
            </Link>
            <span className="text-white/30 text-xs">/</span>
            <span className="text-[11px] font-sans-clean tracking-[0.25em] uppercase text-[#C4A47C] font-medium">
              {continent.name}
            </span>
            <span
              className={`ml-auto sm:ml-2 text-[9px] tracking-[0.18em] uppercase font-sans-clean font-medium px-3 py-1 rounded-[2px] border backdrop-blur-sm ${
                !isDev
                  ? "text-[#F4D7A5] bg-[#132229]/80 border-[#C4A47C]/50"
                  : "text-white/80 bg-black/45 border-white/20"
              }`}
            >
              {continent.id === "asia"
                ? "Includes Volume I: India"
                : "Curated Regional Preview"}
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="font-serif-editorial text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-white mb-4 leading-[1.03]">
              {continent.name}
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-white/80 font-sans-clean font-light leading-relaxed mb-8">
              {continent.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15">
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href="#continent-atlas"
                className="px-6 py-3 bg-[#C4A47C] hover:bg-[#B3936B] text-[#0E1A1E] text-xs font-sans-clean font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-md rounded-[2px]"
              >
                Explore {continent.name} Map
              </a>
              <a
                href="#countries-section"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-sans-clean font-medium tracking-[0.2em] uppercase transition-all duration-300 rounded-[2px]"
              >
                {continent.countries.length} Countries in Region
              </a>
            </div>

            {/* Quick Continent Switcher */}
            <nav
              aria-label="Switch continent"
              className="flex flex-wrap items-center gap-1.5"
            >
              {CONTINENT_SWITCHER.map((item) => {
                const active = item.id === continent.id;
                return (
                  <Link
                    key={item.id}
                    to={`/continent/${item.id}`}
                    className={`px-3 py-1.5 text-[10px] font-sans-clean uppercase tracking-[0.16em] rounded-[2px] border transition-colors ${
                      active
                        ? "bg-white text-[#0E1A1E] border-white font-semibold"
                        : "bg-black/30 text-white/75 border-white/15 hover:border-[#C4A47C] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          02. CONTINENT ATLAS MAP (PRIMARY SUBJECT) & MANIFESTO
      ───────────────────────────────────────────────────────────── */}
      <section
        id="continent-atlas"
        className="relative py-20 sm:py-28 bg-[#FAF8F5] border-b border-black/10"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-black/10 mb-12">
            <div className="lg:col-span-7">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-sans-clean font-semibold block mb-3">
                Geographic Atlas · {continent.name}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18] leading-tight">
                {continent.name} in focus.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#5C5751] font-light leading-relaxed italic font-serif-editorial">
                &ldquo;{continent.manifesto.quote}&rdquo;
              </p>
              <span className="mt-2 block text-[10px] font-sans-clean uppercase tracking-[0.2em] text-[#8C4A32]">
                — {continent.manifesto.author}
              </span>
            </div>
          </div>

          {/* Interactive Map + Selected Country Dossier */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            {/* Left 58%: Dynamic Continent SVG Map */}
            <div className="w-full lg:w-[58%] bg-[#F3EFE8] border border-black/10 p-5 sm:p-8 rounded-[2px]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-black/10">
                <span className="text-[10px] font-sans-clean uppercase tracking-[0.22em] text-[#5C5751]">
                  Cartographic Plate · {continent.name}
                </span>
                <div className="flex items-center gap-4 text-[10px] font-sans-clean uppercase tracking-[0.14em] text-[#5C5751]">
                  {continent.id === "asia" && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#C4A47C] border border-[#8C4A32]" />
                      Complete Volume
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D9CCB6] border border-[#A68A64]" />
                    Featured Country
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#8C4A32]" />
                    Selected
                  </span>
                </div>
              </div>

              <ContinentAtlasMap
                continentId={continent.id}
                activeCountryId={selectedCountry?.id || null}
                onSelectCountry={selectCountry}
              />

              {/* Country Selector Pills */}
              <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap gap-2">
                {continent.countries.map((country, idx) => {
                  const isActive = selectedCountry?.id === country.id;
                  const isComplete = country.id === "india";
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => selectCountry(country.id)}
                      className={`px-3 py-1.5 text-[11px] font-sans-clean tracking-[0.12em] uppercase rounded-[2px] border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#132229] text-[#F4D7A5] border-[#132229]"
                          : "bg-[#FAF8F5] text-[#1C1B18] border-black/15 hover:border-[#8C4A32]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} · {country.name}
                      {isComplete ? " ★" : ""}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 42%: Selected Country Spotlight */}
            {selectedCountry && (
              <div className="w-full lg:w-[42%] bg-white border border-black/10 rounded-[2px] overflow-hidden shadow-sm">
                <div className="relative h-52 sm:h-60 overflow-hidden bg-[#132229]">
                  {selectedCountry.image ? (
                    <img
                      src={selectedCountry.image}
                      alt={selectedCountry.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[radial-gradient(circle_at_25%_25%,rgba(196,164,124,0.25),transparent_55%),linear-gradient(135deg,#132229_0%,#0B1519_100%)] flex items-center justify-center">
                      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C4A47C]/70">
                        {selectedCountry.name} · Regional Plate
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`text-[9px] tracking-[0.18em] uppercase font-sans-clean font-medium px-2.5 py-1 border backdrop-blur-sm ${
                        selectedCountry.id === "india"
                          ? "text-[#F4D7A5] bg-[#132229]/85 border-[#C4A47C]/50"
                          : "text-white/90 bg-black/50 border-white/20"
                      }`}
                    >
                      {selectedCountry.id === "india"
                        ? "Volume I · Complete Collection"
                        : "Editorial Preview"}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <p className="text-[10px] font-sans-clean uppercase tracking-[0.24em] text-[#E8DCC9]">
                      {continent.name}
                    </p>
                    <h3 className="font-serif-editorial text-3xl font-normal text-white">
                      {selectedCountry.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="font-serif-editorial italic text-sm text-[#8C4A32] mb-3">
                    {selectedCountry.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-[#5C5751] font-sans-clean font-light mb-5">
                    {selectedCountry.summary}
                  </p>

                  <div className="mb-6">
                    <span className="text-[10px] font-sans-clean uppercase tracking-[0.2em] text-[#6B655E] block mb-2">
                      Key Heritage Regions
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCountry.sanctuaries.map((s, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-sans-clean tracking-wider uppercase text-[#1C1B18] bg-[#F3EFE8] px-2.5 py-1 rounded-[2px]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedCountry.id === "india" ? (
                    <Link
                      to="/country/india"
                      className="w-full inline-flex items-center justify-between px-5 py-3.5 bg-[#132229] hover:bg-[#1E333D] text-[#F4D7A5] text-xs font-sans-clean font-medium tracking-[0.2em] uppercase transition-colors rounded-[2px]"
                    >
                      <span>Open India Collection</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-[11px] leading-relaxed text-[#5C5751] bg-[#F3EFE8] border border-black/10 px-3.5 py-2.5 rounded-[2px]">
                        Editorial preview within the {continent.name} Atlas. India (Volume I) is ELARA&apos;s first complete country collection.
                      </p>
                      <Link
                        to={`/country/${selectedCountry.id}`}
                        className="w-full inline-flex items-center justify-between px-5 py-3.5 bg-[#132229] hover:bg-[#1E333D] text-[#F4D7A5] text-xs font-sans-clean font-medium tracking-[0.2em] uppercase transition-colors rounded-[2px]"
                      >
                        <span>Preview {selectedCountry.name} Page</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                      <Link
                        to={`/book?continent=${continent.id}&country=${selectedCountry.id}`}
                        className="w-full inline-flex items-center justify-between px-5 py-3 border border-black/15 hover:border-[#132229] text-[#1C1B18] text-[11px] font-sans-clean font-medium tracking-[0.18em] uppercase transition-colors rounded-[2px]"
                      >
                        <span>Inquire About {selectedCountry.name}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          03. SECONDARY COUNTRY INDEX WITHIN {CONTINENT}
      ───────────────────────────────────────────────────────────── */}
      <section
        id="countries-section"
        className="relative py-20 sm:py-24 bg-[#FAF8F5]"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10 mb-12">
            <div>
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-sans-clean font-semibold block mb-3">
                Explore by Country · {continent.name}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1C1B18]">
                Countries of {continent.name}
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#5C5751] font-sans-clean font-light leading-relaxed">
              {continent.id === "asia"
                ? "India is ELARA's first complete country chapter. Other Asian destinations are presented as curated previews."
                : `Browse curated country previews across ${continent.name} while full regional chapters are developed.`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {continent.countries.map((country, idx) => {
              const isIndia = country.id === "india";
              const cardContent = (
                <>
                  <div className="relative h-48 overflow-hidden bg-[#132229]">
                    {country.image ? (
                      <img
                        src={country.image}
                        alt={`${country.name} — ${country.tagline}`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-full w-full bg-[radial-gradient(circle_at_25%_25%,rgba(196,164,124,0.22),transparent_55%),linear-gradient(135deg,#132229_0%,#0B1519_100%)] flex items-center justify-center">
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#C4A47C]/70">
                          {country.name} · Editorial Preview
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-[10px] font-sans-clean tracking-[0.2em] text-white/85 bg-black/45 px-2 py-0.5 rounded-[2px]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`absolute top-3 right-3 text-[9px] tracking-[0.14em] uppercase font-sans-clean font-medium px-2.5 py-0.5 border backdrop-blur-sm ${
                        isIndia
                          ? "text-[#F4D7A5] bg-[#132229]/85 border-[#C4A47C]/50"
                          : "text-white/85 bg-black/45 border-white/20"
                      }`}
                    >
                      {isIndia ? "Volume I · Complete" : "Editorial Preview"}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1 text-left">
                    <div>
                      <h3 className="font-serif-editorial text-2xl font-normal text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors mb-1">
                        {country.name}
                      </h3>
                      <p className="text-xs font-serif-editorial italic text-[#8C4A32] mb-3">
                        {country.tagline}
                      </p>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C5751] font-sans-clean font-light line-clamp-3 mb-4">
                        {country.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/10 flex items-center justify-between text-[11px] font-sans-clean font-medium uppercase tracking-[0.18em] text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors">
                      <span>
                        {isIndia ? "Explore Full Collection" : `Preview ${country.name}`}
                      </span>
                      <span aria-hidden="true">→</span>
                    </div>
                  </div>
                </>
              );

              return (
                <Link
                  key={country.id}
                  to={`/country/${country.id}`}
                  className={`group flex flex-col bg-white border transition-all duration-300 rounded-[2px] overflow-hidden ${
                    isIndia
                      ? "border-[#C4A47C] shadow-md"
                      : "border-black/10 hover:border-[#8C4A32]/50"
                  }`}
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          04. REGIONAL HERITAGE ESSAY & SITE INDEX
      ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 bg-[#0E1A1E] text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
            {/* Left 45%: Sticky Editorial Context + Regional Snapshot + Action */}
            <div className="w-full lg:w-[45%] lg:sticky lg:top-28">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#C4A47C] font-sans-clean font-medium block mb-3">
                Editorial Context · {continent.name}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-white mb-6 leading-tight">
                {continent.unlocked.title}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-white/75 font-sans-clean font-light leading-relaxed">
                {continent.manifesto.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Regional Snapshot & Quick Actions (balances vertical height cleanly) */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-6">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4A47C]">
                    Atlas Coverage
                  </span>
                  <span className="mt-1 block font-serif-editorial text-2xl text-white">
                    {continent.countries.length} {continent.id === "indianocean" ? "Islands" : "Countries"}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4A47C]">
                    Status
                  </span>
                  <span className="mt-1 block font-serif-editorial text-2xl text-white">
                    {continent.id === "asia" ? "Vol. I + Previews" : "Regional Preview"}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to={`/book?continent=${continent.id}`}
                  className="px-6 py-3 bg-[#C4A47C] hover:bg-[#F7F1E8] text-[#0E1A1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors rounded-[2px]"
                >
                  Inquire About {continent.name} →
                </Link>
                <a
                  href="#continent-atlas"
                  className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/65 hover:text-[#C4A47C] transition-colors"
                >
                  Return to Map ↑
                </a>
              </div>
            </div>

            {/* Right 55%: Interactive & Responsive Heritage Sites Index */}
            <div className="w-full lg:w-[55%] border border-white/10 bg-white/[0.03] p-5 sm:p-8 rounded-[2px]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-2 border-b border-white/10">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#C4A47C] font-sans-clean font-medium">
                  Notable Heritage Sites by Country
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/45">
                  Select to focus
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {continent.countries.map((country) => {
                  const isIndia = country.id === "india";
                  const isSelected = selectedCountry?.id === country.id;
                  const rowBody = (
                    <div className="py-4 sm:py-5 flex flex-col gap-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                        <div className="flex items-center gap-2.5">
                          <h3
                            className={`font-serif-editorial text-xl sm:text-2xl transition-colors ${
                              isSelected ? "text-[#C4A47C]" : "text-white group-hover:text-[#C4A47C]"
                            }`}
                          >
                            {country.name}
                          </h3>
                          {isIndia && (
                            <span className="text-[9px] font-mono uppercase tracking-[0.16em] px-2 py-0.5 bg-[#C4A47C]/20 text-[#F4D7A5] border border-[#C4A47C]/40 rounded-[2px]">
                              Vol. I
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-sans-clean uppercase tracking-[0.16em] text-[#C4A47C]/90">
                          {country.bestSeason}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <p className="text-xs text-white/65 font-sans-clean font-light leading-relaxed">
                          {country.sanctuaries.join(" · ")}
                        </p>
                        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/45 group-hover:text-[#C4A47C] transition-colors shrink-0">
                          {isIndia ? "Open Collection →" : "Focus on Map ↑"}
                        </span>
                      </div>
                    </div>
                  );

                  return isIndia ? (
                    <Link
                      key={country.id}
                      to="/country/india"
                      className="group block hover:bg-white/[0.03] -mx-3 px-3 rounded-[2px] transition-colors"
                    >
                      {rowBody}
                    </Link>
                  ) : (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => {
                        selectCountry(country.id);
                        document
                          .getElementById("continent-atlas")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="group block w-full text-left hover:bg-white/[0.03] -mx-3 px-3 rounded-[2px] transition-colors cursor-pointer"
                    >
                      {rowBody}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          05. CONTINENT INQUIRY BANNER
      ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 bg-[#142328] text-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 text-center">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C4A47C] font-sans-clean font-medium block mb-4">
            {continent.name} Journey Inquiry
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-white max-w-3xl mx-auto mb-6">
            Planning a cultural journey through{" "}
            <span className="italic text-[#C4A47C]">{continent.name}?</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/60 font-sans-clean font-light max-w-xl mx-auto mb-8">
            {continent.id === "asia"
              ? "Explore our complete Volume I collection in India, or browse curated previews across Asia."
              : `Share your interests for ${continent.name} or explore our first complete country collection in India.`}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={`/book?continent=${continent.id}`}
              className="px-8 py-4 bg-[#C4A47C] hover:bg-[#B3936B] text-[#0E1A1E] text-xs font-sans-clean font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-lg rounded-[2px]"
            >
              Inquire About {continent.name} →
            </Link>
            <Link
              to={continent.id === "asia" ? "/country/india" : "/"}
              className="px-8 py-4 bg-transparent hover:bg-white/5 text-white border border-white/20 text-xs font-sans-clean font-medium tracking-[0.2em] uppercase transition-all duration-300 rounded-[2px]"
            >
              {continent.id === "asia" ? "Explore Volume I: India" : "← Back to World Atlas"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContinentPage;
