import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import DestinationCard from "../../components/destination/DestinationCard";
import { getDestinations } from "../../api/destinations";
import { ALL_DESTINATIONS } from "../../data/destinations";
import { CONTINENTS_DATA } from "../../data/continentData";
import type { Destination } from "../../types/destination";
import { EditorialReveal, LUXURY_EASE } from "../../components/common/EditorialMotion";

const INDIA_CHAPTER_ITEMS: Destination[] = Object.values(ALL_DESTINATIONS).map((d) => ({
  _id: d.id,
  name: d.name,
  slug: d.id,
  shortDescription: d.tagline,
  description: d.overviewParagraphs[0] || d.subtitle,
  country: d.countryName,
  countryCode: d.countryId.toUpperCase().slice(0, 2),
  continent: d.continentName,
  region: d.primaryEra,
  category: "Living Heritage",
  heritageType: d.primaryEra,
  heroImage: d.heroImage,
  coordinates: {
    latitude: d.mapCenter[0],
    longitude: d.mapCenter[1],
  },
  bestTimeToVisit: d.bestMonths,
  estimatedDuration: "10–14 Days",
  createdAt: "",
  updatedAt: "",
}));

const GLOBAL_PREVIEW_ITEMS: Destination[] = Object.values(CONTINENTS_DATA).flatMap((cont) =>
  cont.countries
    .filter((c) => c.id !== "india")
    .map((c) => ({
      _id: `${cont.id}-${c.id}`,
      name: c.name,
      slug: c.id,
      shortDescription: c.tagline,
      description: c.summary,
      country: c.name,
      countryCode: c.id.toUpperCase().slice(0, 2),
      continent: cont.name,
      region: c.sanctuaries.join(" · "),
      category: cont.name,
      heritageType: c.unescoCount,
      heroImage: c.image || "",
      coordinates: { latitude: 0, longitude: 0 },
      bestTimeToVisit: c.bestSeason,
      estimatedDuration: "Regional Preview",
      createdAt: "",
      updatedAt: "",
    }))
);

const FALLBACK_DESTINATIONS: Destination[] = [
  ...INDIA_CHAPTER_ITEMS,
  ...GLOBAL_PREVIEW_ITEMS,
];

const SEASON_FILTERS = [
  { id: "all", label: "All Seasons" },
  { id: "winter", label: "Winter (Nov–Feb)" },
  { id: "spring", label: "Spring (Mar–May)" },
  { id: "summer", label: "Summer (Jun–Sep)" },
  { id: "autumn", label: "Autumn (Oct–Nov)" },
];

const Explore = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(
    () => searchParams.get("q") || searchParams.get("destination") || ""
  );
  const [activeContinent, setActiveContinent] = useState(
    () => searchParams.get("continent") || "All"
  );
  const [activeTheme, setActiveTheme] = useState(
    () => searchParams.get("theme") || "all"
  );
  const [activeSeason, setActiveSeason] = useState(
    () => searchParams.get("season") || "all"
  );

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        setLoading(true);
        const data = await getDestinations();
        if (data && data.length > 0) {
          // Merge API records with global regional previews so the atlas always remains global
          const existingIds = new Set(data.map((d) => d.slug));
          const missingPreviews = GLOBAL_PREVIEW_ITEMS.filter((p) => !existingIds.has(p.slug));
          setDestinations([...data, ...missingPreviews]);
        } else {
          setDestinations(FALLBACK_DESTINATIONS);
        }
      } catch {
        // Gracefully hydrate from curated local atlas if API server is offline
        setDestinations(FALLBACK_DESTINATIONS);
      } finally {
        setLoading(false);
      }
    };

    loadDestinations();
  }, []);

  const continents = useMemo(() => {
    const uniqueContinents = Array.from(
      new Set(destinations.map((destination) => destination.continent))
    );
    return ["All", ...uniqueContinents];
  }, [destinations]);

  const filteredDestinations = useMemo(() => {
    const query = search.trim().toLowerCase();

    return destinations.filter((destination) => {
      const matchesContinent =
        activeContinent === "All" ||
        destination.continent === activeContinent;

      const searchableText = [
        destination.name,
        destination.country,
        destination.continent,
        destination.region,
        destination.city,
        destination.category,
        destination.heritageType,
        destination.shortDescription,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        query.length === 0 || searchableText.includes(query);

      const matchesTheme =
        activeTheme === "all" ||
        (activeTheme === "heritage" &&
          /palace|fort|citadel|raj|maratha|heritage|monument|empire|temple|ruins|castle|renaissance|roman|inca|petra|medina/i.test(searchableText)) ||
        (activeTheme === "wildlife" &&
          /wildlife|safari|tiger|wilderness|nature|backwater|reserve|savanna|gorilla|delta|migration|atoll|patagonia/i.test(searchableText)) ||
        (activeTheme === "sacred" &&
          /sacred|ganges|varanasi|monaster|temple|spiritual|ladakh|gompa|shinto|zen|pagoda|angkor|taktsang/i.test(searchableText));

      const seasonText = (destination.bestTimeToVisit || "").toLowerCase();
      const matchesSeason =
        activeSeason === "all" ||
        (activeSeason === "winter" && /nov|dec|jan|feb|year-round|all/.test(seasonText)) ||
        (activeSeason === "spring" && /mar|apr|may|year-round|all/.test(seasonText)) ||
        (activeSeason === "summer" && /jun|jul|aug|sep|year-round|all/.test(seasonText)) ||
        (activeSeason === "autumn" && /oct|nov|sep|year-round|all/.test(seasonText));

      return matchesContinent && matchesSearch && matchesTheme && matchesSeason;
    });
  }, [destinations, search, activeContinent, activeTheme, activeSeason]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean">
      {/* Editorial Hero Band */}
      <section className="relative overflow-hidden bg-[#132229] text-[#F7F1E8] px-6 pb-20 pt-32 md:px-10 md:pb-24 md:pt-40">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_15%_25%,#C4A47C_0,transparent_32%),radial-gradient(circle_at_88%_75%,#8E4D32_0,transparent_30%)] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C4A47C]">
                The Global Heritage Atlas
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
              className="font-serif-editorial text-5xl font-normal leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-8xl"
            >
              Explore places.
              <br />
              <span className="italic text-[#D9C3A2]">
                Discover living stories.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: LUXURY_EASE }}
              className="mt-7 max-w-2xl text-base font-light leading-relaxed text-[#F7F1E8]/75 md:text-lg"
            >
              Search by place, era, or interest. India is ELARA&apos;s first complete
              country collection; other destinations are clearly marked as atlas previews.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Discovery Controls */}
      <section className="sticky top-[68px] z-30 border-y border-black/10 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="w-full lg:max-w-md">
              <label htmlFor="destination-search" className="sr-only">
                Search destinations
              </label>

              <div className="relative flex items-center">
                <svg
                  className="mr-3 h-4 w-4 shrink-0 text-[#8C827A]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.75}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z"
                  />
                </svg>
                <input
                  id="destination-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search sanctuaries, kingdoms, eras..."
                  className="w-full border-b border-black/15 bg-transparent py-2.5 pr-12 text-sm text-[#1C1B18] outline-none transition placeholder:text-[#8C827A]/70 focus:border-[#C4A47C]"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C827A] transition hover:text-[#1C1B18] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Theme & Continent Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[
                { id: "all", label: "All Themes" },
                { id: "heritage", label: "Citadels & Palaces" },
                { id: "wildlife", label: "Wilderness" },
                { id: "sacred", label: "Sacred & Monastic" },
              ].map((theme) => {
                const isActive = activeTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setActiveTheme(theme.id)}
                    className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "border border-black/10 text-[#5C5751] hover:border-[#C4A47C] hover:text-[#1C1B18]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="exploreThemePill"
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                        className="absolute inset-0 rounded-full bg-[#132229] -z-10"
                      />
                    )}
                    {theme.label}
                  </button>
                );
              })}
              {continents.length > 2 &&
                continents
                  .filter((c) => c !== "All")
                  .map((continent) => {
                    const isActive = activeContinent === continent;
                    return (
                      <button
                        key={continent}
                        type="button"
                        onClick={() =>
                          setActiveContinent(isActive ? "All" : continent)
                        }
                        className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#8C4A32] text-white"
                            : "border border-black/10 text-[#5C5751] hover:border-[#C4A47C] hover:text-[#1C1B18]"
                        }`}
                      >
                        {continent}
                      </button>
                    );
                  })}
            </div>
          </div>

          {/* Season Filter Row */}
          <div className="mt-3 pt-3 border-t border-black/5 flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C827A] shrink-0 mr-1">
              Season:
            </span>
            {SEASON_FILTERS.map((season) => {
              const isActive = activeSeason === season.id;
              return (
                <button
                  key={season.id}
                  type="button"
                  onClick={() => setActiveSeason(season.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#132229] text-[#F4D7A5]"
                      : "border border-black/10 text-[#5C5751] hover:border-[#C4A47C] hover:text-[#1C1B18]"
                  }`}
                >
                  {season.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <EditorialReveal className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-black/10 pb-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8C4A32]">
                Curated Index
              </p>
              <h2 className="mt-2 font-serif-editorial text-3xl font-normal text-[#1C1B18] md:text-4xl">
                {loading
                  ? "Consulting the Atlas..."
                  : `${filteredDestinations.length} ${
                      filteredDestinations.length === 1 ? "Sanctuary" : "Sanctuaries"
                    }`}
              </h2>
            </div>

            {!loading && (
              <div className="flex flex-wrap items-center gap-3">
                {activeTheme !== "all" && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTheme("all");
                      searchParams.delete("theme");
                      setSearchParams(searchParams);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#8C4A32]/30 bg-[#8C4A32]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C4A32] hover:bg-[#8C4A32] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Theme: {activeTheme}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                )}
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8C827A]">
                  {activeContinent === "All" ? "Volume I · India Atlas" : activeContinent}
                </p>
              </div>
            )}
          </EditorialReveal>

          {/* Loading */}
          {loading && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="space-y-4">
                  <div className="aspect-[4/3] animate-pulse rounded-[3px] bg-black/5" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-black/5" />
                  <div className="h-7 w-2/3 animate-pulse rounded bg-black/5" />
                </div>
              ))}
            </div>
          )}

          {/* Empty */}
          {!loading && filteredDestinations.length === 0 && (
            <div className="rounded-[3px] border border-black/10 bg-white/60 py-20 text-center">
              <p className="font-serif-editorial text-2xl text-[#1C1B18]">
                No sanctuaries match your inquiry.
              </p>
              <p className="mt-2 text-sm text-[#5C5751]">
                Try clearing your search or selecting another continent.
              </p>
                <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveContinent("All");
                  setActiveTheme("all");
                  setActiveSeason("all");
                  setSearchParams({});
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-[2px] bg-[#132229] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#C4A47C] hover:text-[#132229] cursor-pointer"
              >
                Reset Exploration
              </button>
            </div>
          )}

          {/* Destination Asymmetric Editorial Grid (2 + 3 balanced rows) */}
          {!loading && filteredDestinations.length > 0 && (
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-6">
              {filteredDestinations.map((destination, idx) => (
                <div
                  key={destination._id}
                  className={
                    filteredDestinations.length === 5 && idx < 2
                      ? "lg:col-span-3 min-w-0 flex"
                      : "lg:col-span-2 min-w-0 flex"
                  }
                >
                  <DestinationCard destination={destination} index={idx} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Explore;
