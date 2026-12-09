import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { COUNTRIES_DATA } from "../../data/countryData";
import { CONTINENTS_DATA } from "../../data/continentData";
import type { ItineraryItem, CountryData } from "../../data/countryData";
import { isCountryActive } from "../../config/developmentStatus";
import { CountryRealMap } from "../../components/common/CountryRealMap";
import { INDIA_DESTINATIONS } from "../../data/destinations";
import { FIELD_DISPATCHES } from "../../data/fieldNotesData";
import type { FieldDispatch } from "../../data/fieldNotesData";
import { ArchivalDispatchModal } from "../../components/common/ArchivalDispatchModal";

const ITINERARY_DESTINATION_MAP: Record<string, string> = {
  "maratha-empire-heritage": "maratha-citadels",
  "classic-rajasthan-grandeur": "rajasthan-grandeur",
  "northern-kerala-explorer": "kerala-backwaters",
  "spiritual-ganges-corridor": "sacred-ganges",
  "ladakh-himalayas-expedition": "ladakh-himalayas",
};

const DESTINATION_CHAPTER_META: Record<
  string,
  {
    chapterNumber: string;
    romanNumeral: string;
    regionBadge: string;
    signaturePrivilege: string;
    matchingItineraryId: string;
    durationEstimate: string;
  }
> = {
  "maratha-citadels": {
    chapterNumber: "01",
    romanNumeral: "CHAPTER I",
    regionBadge: "WESTERN DECCAN & SAHYADRI RANGES",
    signaturePrivilege: "Early-morning Raigad ascent & Ellora Kailasa architectural walk",
    matchingItineraryId: "maratha-empire-heritage",
    durationEstimate: "11 Days",
  },
  "rajasthan-grandeur": {
    chapterNumber: "02",
    romanNumeral: "CHAPTER II",
    regionBadge: "THAR DESERT & PRINCELY STATES",
    signaturePrivilege: "Historic palace heritage, Mehrangarh & Lake Pichola architecture",
    matchingItineraryId: "classic-rajasthan-grandeur",
    durationEstimate: "14 Days",
  },
  "kerala-backwaters": {
    chapterNumber: "03",
    romanNumeral: "CHAPTER III",
    regionBadge: "MALABAR COAST & SACRED LAGOONS",
    signaturePrivilege: "Handcrafted Teak Kettuvallam Sailing Away from Commercial Canals",
    matchingItineraryId: "northern-kerala-explorer",
    durationEstimate: "12 Days",
  },
  "sacred-ganges": {
    chapterNumber: "04",
    romanNumeral: "CHAPTER IV",
    regionBadge: "SACRED GANGES BASIN & KHAJURAHO",
    signaturePrivilege: "Dawn wooden boat on the Ganges & evening riverfront aarti",
    matchingItineraryId: "spiritual-ganges-corridor",
    durationEstimate: "10 Days",
  },
  "ladakh-himalayas": {
    chapterNumber: "05",
    romanNumeral: "CHAPTER V",
    regionBadge: "TRANS-HIMALAYAN MONASTIC REALM",
    signaturePrivilege: "05:00 AM Dawn Monastic Puja at Thiksey & Dark-Sky Stargazing at 14,000 Ft",
    matchingItineraryId: "ladakh-himalayas-expedition",
    durationEstimate: "11 Days",
  },
};

const ORDERED_INDIA_DESTINATION_IDS = [
  "maratha-citadels",
  "rajasthan-grandeur",
  "kerala-backwaters",
  "sacred-ganges",
  "ladakh-himalayas",
];

const CountryPage: React.FC = () => {
  const { countryId } = useParams<{ countryId: string }>();

  // Scroll to top on country change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [countryId]);

  const normalizedCountryId = countryId?.toLowerCase() || "";
  const parentContinent =
    normalizedCountryId && !isCountryActive(normalizedCountryId)
      ? Object.values(CONTINENTS_DATA).find((cont) =>
          cont.countries.some((c) => c.id.toLowerCase() === normalizedCountryId)
        )
      : undefined;

  // Resolve canonical country or render a clear curated not-found state
  const countryKey = normalizedCountryId as keyof typeof COUNTRIES_DATA;
  const country: CountryData | undefined = countryKey ? COUNTRIES_DATA[countryKey] : undefined;
  const isDev = country ? !isCountryActive(country.id) : false;

  // State for interactive UI
  const [isReadMoreOpen, setIsReadMoreOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [openPlanningId, setOpenPlanningId] = useState<string | null>(country?.planningItems[0]?.id || null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(country?.faqs[0]?.id || null);
  const [selectedItinerary, setSelectedItinerary] = useState<ItineraryItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedItineraryCategory, setSelectedItineraryCategory] = useState<string>("all");
  const [activeDispatch, setActiveDispatch] = useState<FieldDispatch | null>(null);

  // Scrollspy observer for sticky subnav
  useEffect(() => {
    if (!country) return;
    const handleScroll = () => {
      const sections = [
        "overview",
        ...(country.mapData ? ["map"] : []),
        ...(country.id === "india" ? ["destinations"] : []),
        "itineraries",
        "sanctuaries",
        ...(country.id === "india" ? ["dispatches"] : []),
        "planning",
        "faqs",
      ];
      const scrollPosition = window.scrollY + 220;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [country]);

  const previewCountryFromContinent =
    !country && parentContinent
      ? parentContinent.countries.find(
          (c) => c.id.toLowerCase() === normalizedCountryId
        )
      : undefined;

  if (!country && previewCountryFromContinent && parentContinent) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean">
        {/* Editorial Preview Top Banner */}
        <div className="relative z-30 mt-[76px] sm:mt-[88px] bg-[#132229] border-y border-[#C4A47C]/35 text-[#F7F1E8] py-3.5 px-6 shadow-lg">
          <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#C4A47C] flex-shrink-0" />
              <span className="text-[11px] font-mono tracking-[0.22em] uppercase font-semibold text-[#C4A47C]">
                Editorial Preview · In Progress
              </span>
            </div>
            <p className="text-[12px] sm:text-[13px] text-white/75 font-light leading-relaxed">
              <strong className="text-white font-medium">{previewCountryFromContinent.name}</strong> is currently an editorial preview.{" "}
              <strong className="text-[#F4D7A5] font-medium">India (Volume I)</strong> is ELARA&apos;s first complete country collection.
            </p>
            <Link
              to="/country/india"
              className="text-[11px] uppercase tracking-[0.18em] text-[#C4A47C] hover:text-white border-b border-[#C4A47C]/60 hover:border-white transition-colors pb-0.5 whitespace-nowrap"
            >
              Explore India (Complete) →
            </Link>
          </div>
        </div>

        {/* Country Preview Hero */}
        <section className="mx-auto max-w-7xl px-6 md:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#8C827A]">
                <Link to={`/continent/${parentContinent.id}`} className="hover:text-[#1C1B18] transition-colors">
                  ← {parentContinent.name}
                </Link>
                <span>/</span>
                <span className="text-[#8C4A32] font-semibold">{previewCountryFromContinent.name}</span>
              </div>

              <h1 className="font-serif-editorial text-4xl sm:text-6xl font-normal text-[#1C1B18] leading-tight">
                {previewCountryFromContinent.name}
              </h1>

              <p className="font-serif-editorial italic text-xl text-[#8C4A32]">
                {previewCountryFromContinent.tagline}
              </p>

              <p className="text-sm sm:text-base text-[#4A453F] font-light leading-relaxed">
                {previewCountryFromContinent.summary}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black/10 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C827A] block mb-1">
                    Best Season
                  </span>
                  <span className="font-medium text-[#1C1B18]">{previewCountryFromContinent.bestSeason}</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C827A] block mb-1">
                    Heritage Recognition
                  </span>
                  <span className="font-medium text-[#1C1B18]">{previewCountryFromContinent.unescoCount}</span>
                </div>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C827A] block mb-2.5">
                  Featured Heritage Sites
                </span>
                <div className="flex flex-wrap gap-2">
                  {previewCountryFromContinent.sanctuaries.map((site, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] uppercase tracking-wider bg-white border border-black/10 px-3 py-1.5 rounded-[2px] text-[#1C1B18]"
                    >
                      {site}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to={`/book?continent=${parentContinent.id}&country=${previewCountryFromContinent.id}`}
                  className="px-6 py-3.5 bg-[#132229] hover:bg-[#8C4A32] text-[#F7F1E8] text-xs font-bold uppercase tracking-[0.2em] rounded-[2px] transition-colors"
                >
                  Inquire About {previewCountryFromContinent.name} →
                </Link>
                <Link
                  to="/country/india"
                  className="px-6 py-3.5 border border-black/20 hover:border-[#132229] text-[#1C1B18] text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] transition-colors"
                >
                  Explore India (Volume I)
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-[#132229] border border-black/10 shadow-md">
                {previewCountryFromContinent.image ? (
                  <img
                    src={previewCountryFromContinent.image}
                    alt={previewCountryFromContinent.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[radial-gradient(circle_at_25%_25%,rgba(196,164,124,0.25),transparent_55%),linear-gradient(135deg,#132229_0%,#0B1519_100%)] flex items-center justify-center">
                    <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#C4A47C]">
                      {previewCountryFromContinent.name} · Editorial Preview
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!country) {
    return (
      <main className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] pt-36 pb-24 px-6 md:px-10 flex items-center justify-center">
        <div className="max-w-xl text-center border border-black/10 bg-white p-10 rounded-[3px] shadow-xs">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8C4A32] mb-3">
            Atlas Edition Notice
          </p>
          <h1 className="font-serif-editorial text-4xl font-normal text-[#1C1B18]">
            Country Chapter Not Found
          </h1>
          <p className="mt-4 text-sm font-light leading-relaxed text-[#5C5751]">
            We couldn&apos;t locate a curated country dossier for &ldquo;{countryId}&rdquo;. Explore our global atlas or begin with India, our inaugural complete edition.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/country/india"
              className="bg-[#132229] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-[#C4A47C] hover:text-[#132229] transition-colors"
            >
              Explore Volume I: India →
            </Link>
            <Link
              to="/explore"
              className="border border-black/20 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1B18] hover:border-[#1C1B18] transition-colors"
            >
              Browse Global Atlas
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: "smooth",
      });
    }
  };

  // Filter itineraries by category
  const itineraryCategories = [
    { id: "all", label: "All Expeditions" },
    ...Array.from(new Set(country.itineraries.map((it) => it.category))).map((cat) => ({
      id: cat,
      label: cat,
    })),
  ];

  const filteredItineraries =
    selectedItineraryCategory === "all"
      ? country.itineraries
      : country.itineraries.filter((it) => it.category === selectedItineraryCategory);

  // Filter sanctuaries by category
  const filteredSanctuaries =
    selectedCategory === "all"
      ? country.sanctuaries
      : country.sanctuaries.filter((s) =>
          s.type.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean antialiased selection:bg-[#C4A47C]/30 overflow-x-hidden">
      
      {/* Future country chapters are visible as previews, with planning status made clear. */}
      {isDev && (
        <div className="relative z-30 mt-[76px] sm:mt-[88px] bg-[#132229] border-y border-[#C4A47C]/35 text-[#F7F1E8] py-3.5 px-6 shadow-lg">
          <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#C4A47C] flex-shrink-0" />
              <span className="text-[11px] font-mono tracking-[0.22em] uppercase font-semibold text-[#C4A47C]">
                Editorial Preview · Chapter In Progress
              </span>
            </div>
            <p className="text-[12px] sm:text-[13px] text-white/75 font-sans-clean font-light leading-relaxed">
              <strong className="text-white font-medium">{country.name}</strong> is currently an editorial preview.{" "}
              <strong className="text-[#F4D7A5] font-medium">India (Volume I)</strong> is ELARA&apos;s first complete country collection.
            </p>
            <div className="flex items-center gap-4 whitespace-nowrap">
              <Link
                to={`/book?continent=${parentContinent?.id || "asia"}&country=${country.id}`}
                className="text-[11px] font-sans-clean uppercase tracking-[0.18em] text-white/85 hover:text-[#C4A47C] transition-colors"
              >
                Inquire →
              </Link>
              <Link
                to="/country/india"
                className="text-[11px] font-sans-clean uppercase tracking-[0.18em] text-[#C4A47C] hover:text-white border-b border-[#C4A47C]/60 hover:border-white transition-colors pb-0.5"
              >
                Explore India (Complete) →
              </Link>
            </div>
          </div>
        </div>
      )}
      
      {/* ─────────────────────────────────────────────────────────────
          1. HERO & ARCHIVAL MASTHEAD (SECTION: OVERVIEW)
      ───────────────────────────────────────────────────────────── */}
      <section id="overview" className={`${isDev ? "pt-8 sm:pt-12" : "pt-28 sm:pt-36"} pb-12 sm:pb-16 px-6 md:px-12 max-w-7xl mx-auto`}>
        
        {/* Archival Breadcrumb & Coordinates Badge */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.25em] text-[#8C827A] mb-8 font-medium">
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#1C1B18] transition-colors">Home</Link>
            <span className="text-black/25">/</span>
            <Link to="/explore" className="hover:text-[#1C1B18] transition-colors">Global Atlas</Link>
            <span className="text-black/25">/</span>
            <Link to={`/continent/${country.continentId}`} className="hover:text-[#1C1B18] transition-colors">
              {country.continentName}
            </Link>
            <span className="text-black/25">/</span>
            <span className="text-[#8C4A32] font-semibold">{country.name}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/5 rounded-[2px] border border-black/10 font-mono text-[10px] text-[#5A554E]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4A47C]" />
            <span>[{country.coordinates}]</span>
          </div>
        </div>

        {/* Lead Editorial Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14">
          
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10px] font-sans-clean uppercase tracking-[0.3em] font-semibold text-[#C4A47C]">
              {country.name === "India" ? "BHĀRAT · ELARA'S INAUGURAL ATLAS" : `${country.name.toUpperCase()} EXPEDITIONS`}
              </span>
              <span className="h-px w-8 bg-[#C4A47C]/60" />
            </div>

            <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-normal text-[#1C1B18] tracking-tight leading-[1.06] mb-6">
              {country.name === "India" ? "India, an atlas of living kingdoms." : country.title}
            </h1>

            <p className="text-lg sm:text-xl font-serif-editorial text-[#3D3A34] leading-relaxed max-w-3xl mb-4 font-light">
              {country.leadParagraph}
            </p>

            {/* Expandable Read More / Read Less Drawer */}
            {isReadMoreOpen && (
              <div className="mt-5 space-y-4 text-sm sm:text-[15px] font-sans-clean text-[#5A554E] leading-relaxed max-w-3xl animate-fadeIn border-l-2 border-[#C4A47C] pl-5 py-1">
                {country.extendedText.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}

            <button
              onClick={() => setIsReadMoreOpen(!isReadMoreOpen)}
              className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#8C4A32] hover:text-[#1C1B18] transition-colors cursor-pointer"
            >
              <span>{isReadMoreOpen ? "Read less" : "Read more about our approach"}</span>
              <span className="text-base font-bold leading-none">{isReadMoreOpen ? "⊟" : "⊞"}</span>
            </button>
          </div>

          {/* Right Action Callout */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 pt-2">
            <button
              onClick={() => scrollToSection("itineraries")}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#C4A47C] hover:bg-[#B3936B] text-[#1C1B18] text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 shadow-md hover:shadow-lg rounded-[2px] cursor-pointer"
            >
              Explore Blueprints
            </button>
            <span className="text-[11px] text-[#8C827A] font-sans-clean tracking-wider">
              Custom pacing · Subject to availability
            </span>
          </div>

        </div>

        {/* Asymmetrical Editorial Magazine Collage (Condé Nast / Architectural Digest Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          
          {/* Main Large Showcase Frame (Left 7 Cols) */}
          {country.collageImages[0] && (
            <div className="lg:col-span-7 group relative overflow-hidden bg-neutral-900 shadow-sm rounded-[3px] border border-black/5 min-h-[360px] lg:min-h-[480px]">
              <img
                src={country.collageImages[0].url}
                alt={country.collageImages[0].caption}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-3.5 left-3.5 bg-black/60 backdrop-blur-xs px-3 py-1 rounded-[1px] text-[10px] font-mono tracking-widest text-[#C4A47C] uppercase">
                FEATURED ARCHIVAL FRAME · 01 / 04
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-6 sm:p-8">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#C4A47C] uppercase block mb-1">
                    LANDMARK PERSPECTIVE
                  </span>
                  <p className="text-sm sm:text-base font-serif-editorial text-white/95 leading-snug max-w-xl">
                    {country.collageImages[0].caption}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Right Column with 3 Staggered Frames (Right 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            {/* Top Frame: Taj Mahal Reflection */}
            {country.collageImages[1] && (
              <div className="group relative overflow-hidden bg-neutral-900 shadow-sm rounded-[3px] border border-black/5 flex-1 min-h-[220px]">
                <img
                  src={country.collageImages[1].url}
                  alt={country.collageImages[1].caption}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-2.5 left-2.5 bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded-[1px] text-[9px] font-mono tracking-widest text-white/90 uppercase">
                  02 / 04
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-4">
                  <p className="text-xs font-sans-clean font-medium text-white/95 leading-tight">
                    {country.collageImages[1].caption}
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Row: 2 Split Frames (Kerala Houseboats & Varanasi Ghats) */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5 flex-1 min-h-[220px]">
              {country.collageImages.slice(2, 4).map((img, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden bg-neutral-900 shadow-sm rounded-[3px] border border-black/5 h-full min-h-[190px]"
                >
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded-[1px] text-[9px] font-mono tracking-widest text-white/90 uppercase">
                    0{idx + 3} / 04
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-3 sm:p-4">
                    <p className="text-[11px] font-sans-clean font-medium text-white/95 leading-tight">
                      {img.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. STICKY IN-PAGE SUBNAV BAR (CLEAN & RESPONSIVE)
      ───────────────────────────────────────────────────────────── */}
      <nav className="sticky top-16 sm:top-20 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-y border-black/10 transition-all duration-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-1 sm:gap-3 lg:gap-4 py-3.5 min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {[
              { id: "overview", label: "Overview" },
              ...(country.mapData ? [{ id: "map", label: "Highlights" }] : []),
              ...(country.id === "india" ? [{ id: "destinations", label: "Destinations" }] : []),
              { id: "itineraries", label: "Itineraries" },
              { id: "sanctuaries", label: "Sanctuaries" },
              ...(country.id === "india" ? [{ id: "dispatches", label: "Dispatches" }] : []),
              { id: "planning", label: "Planning" },
              { id: "faqs", label: "FAQs" },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`relative py-1 px-2.5 text-xs sm:text-[13px] font-sans-clean font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive ? "text-[#8C4A32] font-semibold" : "text-[#5A554E] hover:text-[#1C1B18]"
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#8C4A32] rounded-full animate-fadeIn" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Consultation Trigger */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to={`/book?country=${country.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1C1B18] hover:bg-[#C4A47C] hover:text-[#14120E] text-white text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors rounded-[2px] whitespace-nowrap"
            >
              <span>Begin Journey</span>
              <span>→</span>
            </Link>
          </div>

        </div>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          3. REAL INTERACTIVE MAP & HIGHLIGHTS ("What to look out for")
      ───────────────────────────────────────────────────────────── */}
      {country.mapData && (
        <CountryRealMap mapData={country.mapData} />
      )}

      {/* ─────────────────────────────────────────────────────────────
          3.5 SIGNATURE DESTINATION REALMS (EDITORIAL CHAPTERS)
      ───────────────────────────────────────────────────────────── */}
      {country.id === "india" && (() => {
        const orderedDestinations = ORDERED_INDIA_DESTINATION_IDS.map(
          (id) => INDIA_DESTINATIONS[id]
        ).filter(Boolean);
        const featuredChapter = orderedDestinations[0];
        const companionChapters = orderedDestinations.slice(1);
        const featuredMeta = featuredChapter ? DESTINATION_CHAPTER_META[featuredChapter.id] : null;

        return (
          <section id="destinations" className="py-24 sm:py-32 bg-[#14120E] text-[#FAF8F5] px-6 md:px-12 border-y border-[#C4A47C]/30 relative overflow-hidden">
            {/* Architectural radial watermark */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_15%_20%,#C4A47C_0,transparent_40%),radial-gradient(circle_at_85%_80%,#8E4D32_0,transparent_40%)]" />

            <div className="max-w-7xl mx-auto relative z-10">
              {/* Section Masthead */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/10 gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] tracking-[0.4em] uppercase text-[#C4A47C] font-mono font-semibold">
                      HERITAGE REGIONS · ARCHIVAL CHAPTERS
                    </span>
                    <span className="h-px w-10 bg-[#C4A47C]/40" />
                  </div>
                  <h2 className="font-serif-editorial text-4xl sm:text-6xl font-normal text-[#FAF8F5] tracking-tight leading-[1.05]">
                    The Five Living Chapters of India
                  </h2>
                  <p className="text-sm sm:text-base text-white/70 font-sans-clean mt-3 max-w-2xl font-light leading-relaxed">
                    Each realm is curated as a distinct historical chapter — from mountain fortress battlements and Rajput desert citadels to silent palm backwaters, sacred river ghats, and high-altitude Buddhist gompas.
                  </p>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-[#C4A47C]">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#C4A47C] animate-pulse" />
                  <span className="tracking-[0.2em] uppercase">05 CURATED REGIONAL ATLASES</span>
                </div>
              </div>

              {/* 01: Flagship Sovereign Chapter Spread */}
              {featuredChapter && (
                <article className="group relative bg-[#1A1713] border border-white/10 rounded-[3px] overflow-hidden shadow-2xl hover:border-[#C4A47C]/70 transition-all duration-700 mb-12">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Left: Cinematic Showcase */}
                    <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[520px] overflow-hidden bg-neutral-950">
                      <img
                        src={featuredChapter.heroImage}
                        alt={featuredChapter.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#14120E] via-black/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#1A1713]" />

                      {/* Floating Provenance Badges */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                        <span className="bg-[#14120E]/90 text-[#C4A47C] border border-[#C4A47C]/40 text-[9px] font-mono uppercase tracking-[0.25em] font-bold px-3 py-1 rounded-[1px] backdrop-blur-xs">
                          {featuredMeta?.romanNumeral} · FLAGSHIP CHAPTER {featuredMeta?.chapterNumber}
                        </span>
                        <span className="bg-black/70 text-white/80 text-[9px] font-mono px-2.5 py-1 rounded-[1px] backdrop-blur-xs border border-white/10">
                          {featuredChapter.coordinates.split("·")[0]}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 z-10 bg-black/80 backdrop-blur-xs px-3 py-1 text-[10px] font-mono text-[#D9C3A2] rounded-[1px] border border-white/10">
                        ALTITUDE: {featuredChapter.altitude}
                      </div>
                    </div>

                    {/* Right: Chapter Narrative & Provenance */}
                    <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#1A1713]">
                      <div>
                        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-5 text-[10px] font-mono tracking-[0.25em] text-[#C4A47C] uppercase">
                          <span>{featuredMeta?.regionBadge || "WESTERN DECCAN"}</span>
                          <span>{featuredChapter.primaryEra.split("·")[0]}</span>
                        </div>

                        <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#FAF8F5] font-normal leading-tight mb-4 group-hover:text-[#C4A47C] transition-colors">
                          {featuredChapter.name}
                        </h3>

                        <p className="text-xs sm:text-[13px] text-white/75 font-sans-clean leading-relaxed font-light mb-6">
                          {featuredChapter.subtitle}
                        </p>

                        {/* Lead Archival Quote */}
                        {featuredChapter.leadQuote && (
                          <div className="p-4 bg-black/40 border-l-2 border-[#C4A47C] rounded-[1px] mb-6">
                            <p className="text-xs font-serif-editorial italic text-[#E6D5B8] leading-relaxed">
                              "{featuredChapter.leadQuote}"
                            </p>
                            {featuredChapter.quoteAuthor && (
                              <span className="block text-[9px] font-mono tracking-wider text-[#8C827A] mt-1.5 uppercase">
                                — {featuredChapter.quoteAuthor}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Curatorial Privilege */}
                        <div className="mb-6 pt-4 border-t border-white/10">
                          <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C4A47C] block mb-1.5 font-bold">
                            SIGNATURE CURATORIAL PRIVILEGE
                          </span>
                          <p className="text-xs text-[#FAF8F5] font-sans-clean flex items-start gap-2">
                            <span className="text-[#C4A47C]">⚔️</span>
                            <span>{featuredMeta?.signaturePrivilege}</span>
                          </p>
                        </div>
                      </div>

                      {/* Dual Action Buttons */}
                      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                        <Link
                          to={`/destination/${featuredChapter.id}`}
                          className="w-full sm:flex-1 py-3.5 px-5 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs font-bold uppercase tracking-[0.2em] rounded-[2px] transition-all text-center shadow-md flex items-center justify-center gap-2"
                        >
                          <span>Explore Chapter</span>
                          <span>→</span>
                        </Link>
                        <Link
                          to={`/book?destination=${featuredChapter.id}&itinerary=${featuredMeta?.matchingItineraryId || "maratha-empire-heritage"}`}
                          className="w-full sm:w-auto py-3.5 px-5 border border-white/20 hover:border-[#C4A47C] text-white hover:text-[#C4A47C] text-xs font-semibold uppercase tracking-[0.18em] rounded-[2px] transition-colors text-center"
                        >
                          Plan Chapter Route
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* Chapters 02 – 05: Paired Editorial Chapter Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                {companionChapters.map((dest) => {
                  const meta = DESTINATION_CHAPTER_META[dest.id];
                  return (
                    <article
                      key={dest.id}
                      className="group bg-[#161411] border border-white/10 rounded-[3px] overflow-hidden shadow-lg hover:border-[#C4A47C]/70 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
                    >
                      <div>
                        {/* Top Image Frame */}
                        <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
                          <img
                            src={dest.heroImage}
                            alt={dest.name}
                            className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#161411] via-transparent to-black/40" />

                          {/* Chapter & Era Badge */}
                          <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2 z-10">
                            <span className="bg-[#14120E]/90 text-[#C4A47C] border border-[#C4A47C]/40 text-[9px] font-mono uppercase tracking-[0.25em] font-bold px-2.5 py-1 rounded-[1px] backdrop-blur-xs">
                              {meta?.romanNumeral || "CHAPTER"} · {meta?.chapterNumber || "00"}
                            </span>
                            <span className="bg-black/70 text-white/80 text-[9px] font-mono px-2 py-0.5 rounded-[1px] backdrop-blur-xs">
                              {dest.primaryEra.split("·")[0]}
                            </span>
                          </div>

                          <div className="absolute bottom-3 left-3.5 z-10">
                            <span className="text-[10px] font-mono tracking-widest text-[#D9C3A2] bg-black/60 px-2.5 py-0.5 rounded-[1px] backdrop-blur-xs">
                              {dest.coordinates.split("·")[0]} · {dest.altitude}
                            </span>
                          </div>
                        </div>

                        {/* Chapter Body */}
                        <div className="p-6 sm:p-8">
                          <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#C4A47C] font-semibold block mb-2">
                            {meta?.regionBadge || dest.tagline.split("·")[0]}
                          </span>

                          <h3 className="font-serif-editorial text-2xl sm:text-[26px] font-normal text-[#FAF8F5] mb-3 group-hover:text-[#C4A47C] transition-colors leading-snug">
                            {dest.name}
                          </h3>

                          <p className="text-xs sm:text-[13px] text-white/70 font-sans-clean leading-relaxed font-light mb-5">
                            {dest.subtitle}
                          </p>

                          {/* Curatorial Privilege */}
                          {meta?.signaturePrivilege && (
                            <div className="p-3.5 bg-black/40 border-l-2 border-[#C4A47C]/60 rounded-[1px] mb-2">
                              <span className="text-[9px] font-mono uppercase tracking-wider text-[#C4A47C] block mb-1 font-bold">
                                CURATORIAL PRIVILEGE
                              </span>
                              <p className="text-xs text-white/85 font-sans-clean leading-snug">
                                {meta.signaturePrivilege}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Actions Footer */}
                      <div className="p-6 sm:p-8 pt-0 mt-auto">
                        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                          <Link
                            to={`/destination/${dest.id}`}
                            className="w-full sm:flex-1 py-3 px-4 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-[11px] font-bold uppercase tracking-[0.18em] rounded-[2px] transition-all text-center flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <span>Explore Chapter Guide</span>
                            <span>→</span>
                          </Link>
                          <Link
                            to={`/book?destination=${dest.id}${meta?.matchingItineraryId ? `&itinerary=${meta.matchingItineraryId}` : ""}`}
                            className="w-full sm:w-auto py-3 px-4 border border-white/20 hover:border-[#C4A47C] text-white hover:text-[#C4A47C] text-[11px] font-semibold uppercase tracking-[0.16em] rounded-[2px] transition-colors text-center"
                          >
                            Plan Route
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })()}

      {/* ─────────────────────────────────────────────────────────────
          4. CURATED PRIVATE ITINERARIES (SIGNATURE EXPEDITIONS)
      ───────────────────────────────────────────────────────────── */}
      <section id="itineraries" className="py-24 sm:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-8 border-b border-black/10 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-mono font-semibold">
                {isDev ? "EDITORIAL PREVIEW OUTLINES" : "CURATED ITINERARY OUTLINES · VOLUME I"}
              </span>
              <span className="h-px w-8 bg-[#8C4A32]/40" />
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18] tracking-tight">
              Signature Expeditions to {country.name}
            </h2>
            <p className="text-sm sm:text-base text-[#5A554E] font-sans-clean mt-2 max-w-2xl font-light leading-relaxed">
              Every itinerary outline is paced around unhurried cultural discovery, regional architecture, and heritage stay options.
            </p>
          </div>

          {/* Filter Chips for Itineraries */}
          <div className="flex flex-wrap items-center gap-2">
            {itineraryCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedItineraryCategory(cat.id)}
                className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors rounded-[1px] cursor-pointer ${
                  selectedItineraryCategory === cat.id
                    ? "bg-[#1C1B18] text-white font-semibold shadow-xs"
                    : "text-[#736B63] hover:text-[#1C1B18] border border-black/10 bg-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Itineraries Editorial Ledger (Horizontal Route Rows — zero stacked box fatigue) */}
        <div className="divide-y divide-black/10 border-y border-black/10">
          {filteredItineraries.map((itinerary, idx) => {
            const matchingDestId = ITINERARY_DESTINATION_MAP[itinerary.id] || "maratha-citadels";

            return (
              <article
                key={itinerary.id}
                className="group py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 transition-colors"
              >
                {/* Compact Route Thumbnail */}
                <div className="relative w-full lg:w-64 xl:w-72 aspect-[16/10] shrink-0 overflow-hidden rounded-[2px] bg-neutral-900">
                  <img
                    src={itinerary.image}
                    alt={itinerary.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Middle: Route Meta, Title, Summary & Inline Waypoints */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] mb-2">
                    <span className="font-bold">Route 0{idx + 1}</span>
                    <span className="text-black/25">·</span>
                    <span>{itinerary.duration}</span>
                    <span className="text-black/25">·</span>
                    <span className="text-[#5A554E]">{itinerary.category}</span>
                  </div>

                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors leading-snug mb-2.5">
                    {itinerary.title}
                  </h3>

                  <p className="text-sm text-[#5A554E] font-sans-clean leading-relaxed font-light max-w-2xl mb-4">
                    {itinerary.summary}
                  </p>

                  {/* Clean Inline Route Line */}
                  <p className="text-xs font-sans-clean text-[#1C1B18]/80 font-medium">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C827A] mr-2">
                      Route:
                    </span>
                    {itinerary.route.join("  —  ")}
                  </p>
                </div>

                {/* Right: Indicative Pricing & Actions */}
                <div className="w-full lg:w-56 shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch justify-between gap-3 lg:border-l lg:border-black/10 lg:pl-8">
                  {itinerary.indicativePrice && (
                    <div className="lg:mb-1">
                      <span className="block text-[9px] font-mono uppercase tracking-[0.2em] text-[#8C827A]">
                        Indicative Estimate
                      </span>
                      <span className="text-xs font-semibold text-[#1C1B18]">
                        {itinerary.indicativePrice.split("·")[0].trim()}
                      </span>
                    </div>
                  )}

                  {isDev ? (
                    <Link
                      to={`/book?continent=${parentContinent?.id || "asia"}&country=${country.id}`}
                      className="py-3 px-4 bg-[#1C1B18] hover:bg-[#C4A47C] hover:text-[#14120E] text-white text-[11px] font-bold uppercase tracking-[0.18em] rounded-[2px] transition-all text-center whitespace-nowrap"
                    >
                      Inquire about {country.name} →
                    </Link>
                  ) : (
                    <Link
                      to={`/book?itinerary=${itinerary.id}&destination=${matchingDestId}`}
                      className="py-3 px-4 bg-[#1C1B18] hover:bg-[#C4A47C] hover:text-[#14120E] text-white text-[11px] font-bold uppercase tracking-[0.18em] rounded-[2px] transition-all text-center whitespace-nowrap"
                    >
                      Plan this journey →
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedItinerary(itinerary)}
                    className="py-2.5 px-4 border border-black/15 hover:border-[#1C1B18] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1B18] hover:bg-white transition-all rounded-[2px] cursor-pointer text-center whitespace-nowrap"
                  >
                    View route outline
                  </button>
                </div>
              </article>
            );
          })}
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. ACCOMMODATION & ROYAL SANCTUARIES
      ───────────────────────────────────────────────────────────── */}
      <section id="sanctuaries" className="py-20 sm:py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-black/10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-black/10 gap-6">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2">
              THE CURATED RESIDENCY COLLECTION
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18]">
              Heritage Palaces &amp; Regional Stays
            </h2>
            <p className="text-sm text-[#5A554E] font-sans-clean mt-2 max-w-2xl font-light">
              Selected stays focus on historic architecture, lakeside palaces, and regional wilderness lodges across India.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "All Sanctuaries" },
              { id: "palace", label: "Palaces" },
              { id: "heritage", label: "Heritage" },
              { id: "wilderness", label: "Wilderness" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors rounded-[1px] cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#1C1B18] text-white font-semibold"
                    : "text-[#736B63] hover:text-[#1C1B18] border border-black/10 bg-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accommodation Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSanctuaries.map((sanctuary) => (
            <div
              key={sanctuary.id}
              className="group bg-white border border-black/10 rounded-[2px] overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-lg transition-all duration-300"
            >
              {/* Image Frame */}
              <div>
                <div className="relative aspect-[16/11] overflow-hidden bg-neutral-900">
                  <img
                    src={sanctuary.image}
                    alt={sanctuary.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                    loading="lazy"
                  />
                  
                  {/* Vertical Review Badge on Right Edge */}
                  <div className="absolute top-0 right-0 bottom-0 w-7 bg-[#1C1B18]/90 backdrop-blur-xs flex items-center justify-center border-l border-white/10">
                    <span className="transform -rotate-90 text-[8px] uppercase tracking-[0.25em] font-bold text-[#C4A47C] whitespace-nowrap">
                      HERITAGE
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <span className="inline-block text-[9px] font-mono tracking-widest text-[#8C4A32] uppercase font-semibold mb-1">
                    {sanctuary.reviewScore}
                  </span>
                  <h4 className="font-serif-editorial text-xl font-normal text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors leading-tight mb-1">
                    {sanctuary.name}
                  </h4>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C4A47C] font-semibold mb-3">
                    {sanctuary.location}
                  </p>
                  <p className="text-xs text-[#5A554E] font-sans-clean leading-relaxed font-light">
                    {sanctuary.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-black/5 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#8C827A]">
                    {sanctuary.type}
                  </span>
                  {isDev ? (
                    <span className="text-[10px] uppercase font-semibold tracking-wider text-[#8C827A]">
                      Planning coming soon
                    </span>
                  ) : (
                    <Link
                      to={`/book?sanctuary=${sanctuary.id}`}
                      className="text-[10px] uppercase font-semibold tracking-wider text-[#8C4A32] hover:text-[#1C1B18] transition-colors flex items-center gap-1"
                    >
                      <span>View stay options</span>
                      <span>→</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          5.5 FIELD DISPATCHES & CURATORIAL JOURNAL (FOR INDIA)
      ───────────────────────────────────────────────────────────── */}
      {country.id === "india" && (
        <section id="dispatches" className="py-24 sm:py-32 bg-[#0C171A] text-white px-6 md:px-12 relative overflow-hidden border-t border-white/10">
          {/* Subtle topographic contour background pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#C4A47C_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-14">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] tracking-[0.4em] uppercase text-[#C4A47C] font-mono font-semibold">
                    SAMPLE FIELD NOTES · VOLUME I
                  </span>
                  <span className="h-px w-8 bg-[#C4A47C]/40" />
                </div>
                <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-[1.08]">
                  Field Dispatches from the <span className="italic text-[#C4A47C]">Five Realms</span>
                </h2>
                <p className="text-sm sm:text-base text-white/70 font-sans-clean mt-4 max-w-xl font-light leading-relaxed">
                  Sample cultural dispatches, architectural notes, and regional stories exploring living heritage across India.
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-[#C4A47C]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#C4A47C] animate-pulse" />
                <span className="tracking-[0.2em] uppercase">05 ARCHIVAL MONOGRAPHS</span>
              </div>
            </div>

            {/* Lead Essay + 2x2 Magazine Index */}
            <div className="space-y-8">
              {FIELD_DISPATCHES[0] && (
                <article
                  onClick={() => setActiveDispatch(FIELD_DISPATCHES[0])}
                  className="group grid grid-cols-1 lg:grid-cols-12 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#C4A47C]/60 transition-all duration-500 rounded-[2px] overflow-hidden cursor-pointer"
                >
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-black/50">
                    <img
                      src={FIELD_DISPATCHES[0].image}
                      alt={FIELD_DISPATCHES[0].title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C171A]/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#14120E]/90 text-[#C4A47C] font-mono text-[9px] uppercase tracking-[0.2em] font-bold rounded-[1px] border border-[#C4A47C]/30">
                      Lead Essay · {FIELD_DISPATCHES[0].romanNumeral}
                    </span>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C4A47C] mb-2">
                        {FIELD_DISPATCHES[0].category} · {FIELD_DISPATCHES[0].readTime}
                      </p>
                      <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-white leading-snug mb-3 group-hover:text-[#F3ECE1] transition-colors">
                        {FIELD_DISPATCHES[0].title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/70 font-sans-clean leading-relaxed font-light">
                        {FIELD_DISPATCHES[0].excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-white/60">
                        {FIELD_DISPATCHES[0].location}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#C4A47C] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Read Monograph →
                      </span>
                    </div>
                  </div>
                </article>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {FIELD_DISPATCHES.slice(1).map((dispatch) => (
                  <article
                    key={dispatch.id}
                    onClick={() => setActiveDispatch(dispatch)}
                    className="group flex flex-col sm:flex-row gap-5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-[#C4A47C]/50 p-5 rounded-[2px] cursor-pointer transition-all duration-300"
                  >
                    <div className="w-full sm:w-36 aspect-[16/10] sm:aspect-[4/5] shrink-0 overflow-hidden rounded-[2px] bg-black/50">
                      <img
                        src={dispatch.image}
                        alt={dispatch.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1 min-w-0">
                      <div>
                        <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#C4A47C] mb-1.5">
                          {dispatch.romanNumeral} · {dispatch.readTime}
                        </p>
                        <h3 className="font-serif-editorial text-xl font-normal text-white leading-snug mb-2 group-hover:text-[#F3ECE1] transition-colors">
                          {dispatch.title}
                        </h3>
                        <p className="text-xs text-white/65 font-sans-clean leading-relaxed font-light line-clamp-2">
                          {dispatch.excerpt}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
                        <span className="text-white/50 truncate mr-3">{dispatch.location}</span>
                        <span className="text-[#C4A47C] shrink-0 group-hover:translate-x-1 transition-transform">
                          Read →
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          6. CURATORIAL ADVICE & LOGISTICS
      ───────────────────────────────────────────────────────────── */}
      <section id="planning" className="py-20 sm:py-28 bg-[#F5EFE6] border-y border-black/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="max-w-3xl mb-12">
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2">
              CURATORIAL LOGISTICS & INSIGHTS
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18]">
              Planning your journey to {country.name}
            </h2>
          </div>

          {/* Planning Accordion Drawer */}
          <div className="divide-y divide-black/10 border-y border-black/10 bg-white/80 backdrop-blur-xs rounded-[2px] shadow-xs mb-16">
            {country.planningItems.map((item) => {
              const isOpen = openPlanningId === item.id;
              return (
                <div key={item.id} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenPlanningId(isOpen ? null : item.id)}
                    className="w-full py-5 sm:py-6 px-6 sm:px-8 flex items-center justify-between text-left cursor-pointer hover:bg-black/2.5 transition-colors"
                  >
                    <div>
                      <h3 className="font-serif-editorial text-xl sm:text-2xl font-normal text-[#1C1B18]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#736B63] font-sans-clean mt-0.5">
                        {item.summary}
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center text-sm font-semibold text-black/60 transition-colors">
                      {isOpen ? "−" : "+"}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-1 text-xs sm:text-sm text-[#4A453F] font-sans-clean leading-relaxed space-y-3 animate-fadeIn">
                      {item.details.map((paragraph, dIdx) => (
                        <p key={dIdx} className="leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Cultural Heritage Banner */}
          <div className="relative overflow-hidden bg-[#132229] rounded-[3px] p-8 sm:p-12 shadow-xl text-[#FAF8F5] border border-white/10">
            <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#C4A47C_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-block px-3 py-1 bg-[#FAF8F5]/10 border border-[#C4A47C]/40 text-[#C4A47C] text-[10px] uppercase tracking-[0.25em] font-semibold mb-4 rounded-[1px]">
                  Living Heritage Sanctuary · Royal Ateliers
                </span>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#FAF8F5] font-normal leading-snug mb-3">
                  Sacred Rituals, Living Guilds & Royal Archives
                </h3>
                <p className="text-sm font-sans-clean text-white/75 leading-relaxed max-w-2xl font-light">
                  Every region preserves its own visual language — from Maharashtra's stone hill fortresses and Rajasthan's block-printed indigo to Kerala's painted temple sanctums. Explore these craft and architectural traditions through regional visits.
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  to={isDev ? `/book?continent=${parentContinent?.id || "asia"}&country=${country.id}` : `/book?country=${country.id}`}
                  className="px-7 py-4 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs uppercase tracking-[0.22em] font-bold transition-all duration-300 shadow-md rounded-[2px] text-center"
                >
                  {isDev ? `Inquire About ${country.name} →` : "Plan an India Journey →"}
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. FAQS SECTION
      ───────────────────────────────────────────────────────────── */}
      <section id="faqs" className="py-20 sm:py-28 bg-[#F2EDE4] border-t border-black/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            
            {/* Left Column */}
            <div className="lg:col-span-4">
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2">
                FREQUENT INQUIRIES
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-6xl font-normal text-[#8C4A32] mb-4">
                FAQs
              </h2>
              <p className="text-sm sm:text-base font-sans-clean text-[#5A554E] leading-relaxed mb-6 font-light">
                Use the Trip Planner to share your preferred dates, pacing, and route interests for {country.name}.
              </p>
              <div className="pt-4 border-t border-black/10">
                <Link
                  to={isDev ? `/book?continent=${parentContinent?.id || "asia"}&country=${country.id}` : "/book?country=india"}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#1C1B18] hover:text-[#E06D44] transition-colors"
                >
                  <span>{isDev ? `Inquire About ${country.name}` : "Open India Trip Planner"}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-8 divide-y divide-black/10 border-y border-black/10 bg-white/80 backdrop-blur-xs rounded-[2px] shadow-xs">
              {country.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="transition-colors">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full py-4 sm:py-5 px-6 sm:px-8 flex items-center justify-between text-left cursor-pointer hover:bg-black/2.5 transition-colors"
                    >
                      <h3 className="font-serif-editorial text-lg sm:text-xl font-normal text-[#1C1B18] pr-4">
                        {faq.question}
                      </h3>
                      <svg
                        className={`w-4 h-4 text-[#8C4A32] transition-transform duration-300 flex-shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {isOpen && (
                      <div className="px-6 sm:px-8 pb-5 text-xs sm:text-sm text-[#4A453F] font-sans-clean leading-relaxed animate-fadeIn font-light">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. THE ELARA HERITAGE STANDARD & CONSULTATION CTA
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-[#142328] text-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#C4A47C] font-semibold block mb-3">
              The ELARA Distinction
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-white mb-4">
              Why Journey With ELARA?
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-light font-sans-clean">
              Every expedition is an unhurried cultural immersion, crafted without compromise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: "01",
                title: "Custom Pacing & Routing",
                desc: "Routes are shaped around your preferred pace, seasonal timing, and architectural or cultural interests.",
              },
              {
                num: "02",
                title: "Custodians of Living Heritage",
                desc: "We partner with senior archaeologists, royal family custodians, and multi-generational guild masters.",
              },
              {
                num: "03",
                title: "Early-Morning & Guided Visits",
                desc: "Stand in quiet solitude before monuments of antiquity before morning gates open to the general public.",
              },
              {
                num: "04",
                title: "Conservation Pledges",
                desc: "A portion of every expedition directly funds indigenous land conservancies and historic architectural preservation.",
              },
            ].map((pillar) => (
              <div key={pillar.num} className="border-t border-white/15 pt-6">
                <span className="text-xs font-mono text-[#C4A47C] block mb-2 font-medium">
                  {pillar.num}
                </span>
                <h4 className="font-serif-editorial text-xl text-white font-normal mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs text-white/60 font-sans-clean leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Grand Pre-Footer Consultation CTA */}
          {!isDev && <div className="mt-16 pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif-editorial text-2xl sm:text-3xl text-white font-normal">
                Ready to plan your bespoke journey to {country.name}?
              </h3>
              <p className="text-xs text-white/60 font-light mt-1">
                Speak directly with our regional desk to begin crafting your itinerary.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                to={`/book?country=${country.id}`}
                className="w-full sm:w-auto px-8 py-4 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs uppercase tracking-[0.22em] font-bold transition-all duration-300 rounded-[2px] text-center shadow-md"
              >
                Plan a journey →
              </Link>
              <Link
                to="/explore"
                className="w-full sm:w-auto px-6 py-4 border border-white/20 hover:border-white text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors rounded-[2px] text-center"
              >
                Explore the global atlas →
              </Link>
            </div>
          </div>}

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. MODAL: ITINERARY BLUEPRINT PREVIEW (100% RELIABLE)
      ───────────────────────────────────────────────────────────── */}
      {selectedItinerary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-[#FAF8F5] text-[#1C1B18] rounded-[2px] shadow-2xl overflow-hidden border border-black/10 max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 sm:p-8 bg-[#142328] text-white flex items-start justify-between">
              <div>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#C4A47C] font-semibold">
                  {selectedItinerary.duration} · {selectedItinerary.badge}
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-white font-normal mt-1">
                  {selectedItinerary.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItinerary(null)}
                className="text-white/60 hover:text-white text-2xl font-light leading-none p-1 cursor-pointer"
                aria-label="Close dialog"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C4A32] mb-2 font-sans-clean">
                  Expedition Overview
                </h4>
                <p className="text-sm sm:text-base font-serif-editorial text-[#3D3A34] leading-relaxed">
                  {selectedItinerary.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C4A32] mb-3 font-sans-clean">
                  Curated Route & Key Waypoints
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-sm bg-black/5 p-4 rounded-[2px]">
                  {selectedItinerary.route.map((stop, idx) => (
                    <React.Fragment key={idx}>
                      <span className="font-medium text-[#1C1B18]">{stop}</span>
                      {idx < selectedItinerary.route.length - 1 && (
                        <span className="text-[#C4A47C]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C4A32] mb-3 font-sans-clean">
                  Signature Highlights Included
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A453F]">
                  {selectedItinerary.highlights.map((hl, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5">
                      <span className="text-[#C4A47C] font-bold">✓</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Day-by-Day Sequential Timeline in Modal */}
              {selectedItinerary.timeline && selectedItinerary.timeline.length > 0 && (
                <div className="pt-3 border-t border-black/10">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C4A32] mb-4 font-sans-clean">
                    Day-by-Day Expedition Flow
                  </h4>
                  <div className="space-y-3.5 relative before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[2px] before:bg-[#C4A47C]/30">
                    {selectedItinerary.timeline.map((step, tIdx) => (
                      <div key={tIdx} className="relative flex items-start gap-3.5 pl-8">
                        <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-[#142328] border-2 border-[#C4A47C] flex items-center justify-center text-[9px] font-mono text-white font-bold">
                          {tIdx + 1}
                        </div>
                        <div className="bg-black/2.5 border border-black/5 p-3.5 sm:p-4 rounded-[2px] flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <h5 className="font-serif-editorial text-sm sm:text-base font-medium text-[#1C1B18]">
                              {step.title}
                            </h5>
                            <span className="text-[10px] font-mono text-[#8C4A32] uppercase tracking-wider font-semibold">
                              {step.days}
                            </span>
                          </div>
                          <p className="text-xs text-[#5A554E] font-sans-clean leading-relaxed font-light">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 bg-white border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-[#736B63] hidden sm:inline">
                Every detail can be refined in your trip inquiry.
              </span>
              {isDev ? (
                <span className="text-xs text-[#736B63]">
                  Journey planning for {country.name} is coming soon.
                </span>
              ) : (
                <Link
                  to={`/book?itinerary=${selectedItinerary.id}&destination=${ITINERARY_DESTINATION_MAP[selectedItinerary.id] || "maratha-citadels"}`}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#1C1B18] hover:bg-[#C4A47C] hover:text-[#14120E] text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-[2px] transition-colors text-center shadow-sm"
                >
                  Plan this journey →
                </Link>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Archival Dispatch Reader Modal */}
      <ArchivalDispatchModal
        dispatch={activeDispatch}
        onClose={() => setActiveDispatch(null)}
      />

    </div>
  );
};

export default CountryPage;
