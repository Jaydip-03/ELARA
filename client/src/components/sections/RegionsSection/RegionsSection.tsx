import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { EditorialReveal, LUXURY_EASE } from "../../common/EditorialMotion";
import {
  AfricaContinent,
  AsiaContinent,
  EuropeContinent,
  AmericasContinent,
  MiddleEastContinent,
  IndianOceanContinent,
} from "./ContinentMaps";

interface RegionShowcaseItem {
  id: string;
  number: string;
  name: string;
  countryCount: string;
  summary: string;
  image: string;
  href: string;
  status: string;
  hasCompleteVolume?: boolean;
  countries: Array<{ id: string; name: string; isComplete?: boolean }>;
  MapComponent: React.FC;
}

const REGIONS: RegionShowcaseItem[] = [
  {
    id: "asia",
    number: "01",
    name: "Asia",
    countryCount: "6 Countries",
    summary:
      "Home to India—ELARA's first complete country collection—alongside Kyoto's temple precincts, Cambodia's stone capitals, Vietnam, Bhutan, and Nepal.",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1400&auto=format&fit=crop",
    href: "/continent/asia",
    status: "Includes Volume I: India",
    hasCompleteVolume: true,
    countries: [
      { id: "india", name: "India", isComplete: true },
      { id: "japan", name: "Japan" },
      { id: "cambodia", name: "Cambodia" },
      { id: "vietnam", name: "Vietnam" },
      { id: "bhutan", name: "Bhutan" },
      { id: "nepal", name: "Nepal" },
    ],
    MapComponent: AsiaContinent,
  },
  {
    id: "africa",
    number: "02",
    name: "Africa",
    countryCount: "6 Countries",
    summary:
      "Savanna conservation corridors, ancient migration routes, desert dunes, and rainforest highlands across Kenya, Tanzania, Botswana, Namibia, Uganda, and Zimbabwe.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1400&auto=format&fit=crop",
    href: "/continent/africa",
    status: "Regional Preview",
    countries: [
      { id: "kenya", name: "Kenya" },
      { id: "tanzania", name: "Tanzania" },
      { id: "botswana", name: "Botswana" },
      { id: "namibia", name: "Namibia" },
      { id: "uganda", name: "Uganda" },
      { id: "zimbabwe", name: "Zimbabwe" },
    ],
    MapComponent: AfricaContinent,
  },
  {
    id: "europe",
    number: "03",
    name: "Europe & Mediterranean",
    countryCount: "4 Countries",
    summary:
      "Classical sanctuaries, Renaissance cities, Moorish palaces, and Mediterranean coastlines across Italy, Greece, Spain, and France.",
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1400&auto=format&fit=crop",
    href: "/continent/europe",
    status: "Regional Preview",
    countries: [
      { id: "italy", name: "Italy" },
      { id: "greece", name: "Greece" },
      { id: "spain", name: "Spain" },
      { id: "france", name: "France" },
    ],
    MapComponent: EuropeContinent,
  },
  {
    id: "americas",
    number: "04",
    name: "The Americas",
    countryCount: "4 Countries",
    summary:
      "Andean stone citadels, Mesoamerican capitals, and Patagonian wilderness across Peru, Mexico, Chile, and Guatemala.",
    image:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=1400&auto=format&fit=crop",
    href: "/continent/americas",
    status: "Regional Preview",
    countries: [
      { id: "peru", name: "Peru" },
      { id: "mexico", name: "Mexico" },
      { id: "chile", name: "Chile & Patagonia" },
      { id: "guatemala", name: "Guatemala" },
    ],
    MapComponent: AmericasContinent,
  },
  {
    id: "middleeast",
    number: "05",
    name: "Middle East & North Africa",
    countryCount: "4 Countries",
    summary:
      "Rose-red desert canyons, Nile monuments, medinas, and frankincense coasts across Jordan, Morocco, Egypt, and Oman.",
    image:
      "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?q=80&w=1400&auto=format&fit=crop",
    href: "/continent/middleeast",
    status: "Regional Preview",
    countries: [
      { id: "jordan", name: "Jordan" },
      { id: "morocco", name: "Morocco" },
      { id: "egypt", name: "Egypt" },
      { id: "oman", name: "Oman" },
    ],
    MapComponent: MiddleEastContinent,
  },
  {
    id: "indianocean",
    number: "06",
    name: "Indian Ocean",
    countryCount: "4 Islands",
    summary:
      "Monsoon-linked spice islands, coral atolls, and highland tea estates across Sri Lanka, Zanzibar, Maldives, and Mauritius.",
    image:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=1400&auto=format&fit=crop",
    href: "/continent/indianocean",
    status: "Regional Preview",
    countries: [
      { id: "srilanka", name: "Sri Lanka" },
      { id: "zanzibar", name: "Zanzibar" },
      { id: "maldives", name: "Maldives" },
      { id: "mauritius", name: "Mauritius" },
    ],
    MapComponent: IndianOceanContinent,
  },
];

const RegionsSection: React.FC = () => {
  const [activeRegionId, setActiveRegionId] = useState<string>(REGIONS[0].id);
  const activeRegion =
    REGIONS.find((r) => r.id === activeRegionId) || REGIONS[0];

  return (
    <section className="relative bg-[#FAF8F5] text-[#1C1B18] py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-black/10">
          <div className="max-w-2xl">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#8C4A32] font-sans-clean font-semibold mb-4">
              A growing global atlas
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#1C1B18] leading-[1.06]">
              Six worlds of{" "}
              <span className="italic font-normal text-[#8C4A32]">living heritage.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5C5751] font-sans-clean font-light">
            Explore regions shaped by centuries of architecture, landscape, and craft. India is our first complete collection; each continent opens an interactive regional atlas.
          </p>
        </EditorialReveal>

        {/* Interactive Region Selector Strip (Replaces Boxy Carousel) */}
        <div
          role="tablist"
          aria-label="Select world region"
          className="mt-6 flex items-center gap-2 sm:gap-6 overflow-x-auto pb-2 border-b border-black/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REGIONS.map((region) => {
            const isActive = region.id === activeRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveRegionId(region.id)}
                className={`relative whitespace-nowrap py-3 text-left transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? "text-[#1C1B18]"
                    : "text-[#78726A] hover:text-[#1C1B18]"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C4A32] mr-2">
                  {region.number}
                </span>
                <span className="font-serif-editorial text-lg sm:text-xl font-normal">
                  {region.name}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="homeRegionUnderline"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8C4A32]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Split-Screen Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="mt-8 flex flex-col lg:flex-row items-stretch overflow-hidden rounded-[2px] border border-black/10 bg-[#F3EFE8]"
          >
            {/* Left 58%: Full-Bleed Regional Photography (clicks through to continent, reveals map watermark on hover) */}
            <Link
              to={activeRegion.href}
              aria-label={`Open ${activeRegion.name} Atlas`}
              className="group relative block w-full lg:w-[58%] min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] overflow-hidden bg-[#132229]"
            >
              <img
                src={activeRegion.image}
                alt={activeRegion.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C171A]/80 via-[#0C171A]/15 to-black/25 transition-colors duration-500 group-hover:via-[#0C171A]/40" />

              {/* Status Badge */}
              <div className="absolute top-5 left-5 z-10">
                <span
                  className={`text-[10px] tracking-[0.18em] uppercase font-sans-clean font-medium px-3 py-1.5 border backdrop-blur-sm ${
                    activeRegion.hasCompleteVolume
                      ? "text-[#F4D7A5] bg-[#132229]/85 border-[#C4A47C]/50"
                      : "text-white/90 bg-black/45 border-white/20"
                  }`}
                >
                  {activeRegion.status}
                </span>
              </div>

              {/* Etched Continent Outline Watermark — reveals on hover */}
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out translate-y-2 group-hover:translate-y-0 scale-110 sm:scale-125">
                <activeRegion.MapComponent />
              </div>

              {/* Caption & hover cue bottom */}
              <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E8DCC9]">
                  Region {activeRegion.number} · {activeRegion.countryCount}
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F4D7A5] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Open {activeRegion.name} →
                </span>
              </div>
            </Link>

            {/* Right 42%: Editorial Dossier & Direct Country Index */}
            <div className="w-full lg:w-[42%] p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#F3EFE8]">
              <div>
                <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-6">
                  <span className="font-serif-editorial text-4xl text-[#C4A47C]">
                    {activeRegion.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C827A]">
                    {activeRegion.countryCount}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1B18] leading-tight mb-4">
                  {activeRegion.name}
                </h3>

                <p className="text-sm sm:text-base text-[#4A453F] font-sans-clean font-light leading-relaxed mb-8">
                  {activeRegion.summary}
                </p>

                {/* Country Index Links */}
                <div className="mb-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8C4A32] font-semibold mb-3">
                    Destinations in {activeRegion.name}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeRegion.countries.map((country) => (
                      <Link
                        key={country.id}
                        to={
                          country.isComplete
                            ? "/country/india"
                            : `/continent/${activeRegion.id}?country=${country.id}#continent-atlas`
                        }
                        className={`px-3 py-1.5 text-[11px] font-sans-clean uppercase tracking-[0.14em] rounded-[2px] border transition-colors ${
                          country.isComplete
                            ? "bg-[#132229] text-[#F4D7A5] border-[#132229] font-semibold hover:bg-[#1E333D]"
                            : "bg-white/80 text-[#1C1B18] border-black/15 hover:border-[#8C4A32] hover:text-[#8C4A32]"
                        }`}
                      >
                        {country.name}
                        {country.isComplete ? " · Vol. I" : ""}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={activeRegion.href}
                  className="inline-flex items-center gap-3 bg-[#132229] hover:bg-[#8C4A32] text-[#F7F1E8] px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors rounded-[2px]"
                >
                  <span>Open {activeRegion.name} Atlas</span>
                  <span aria-hidden="true">→</span>
                </Link>

                {activeRegion.hasCompleteVolume && (
                  <Link
                    to="/country/india"
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C4A32] hover:text-[#1C1B18] border-b border-[#8C4A32]/40 pb-0.5 transition-colors"
                  >
                    India Collection →
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default RegionsSection;
