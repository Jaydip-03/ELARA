import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getDestinationById } from "../../data/destinations";
import type { DestinationData, DestinationLandmark } from "../../data/destinations";
import { DestinationMicroMap } from "../../components/destination/DestinationMicroMap";
import { ArchivalLightbox } from "../../components/destination/ArchivalLightbox";
import { BespokeInquiryDrawer } from "../../components/destination/BespokeInquiryDrawer";
import type { InquiryContext } from "../../components/destination/BespokeInquiryDrawer";

const DestinationPage: React.FC = () => {
  const { destinationId } = useParams<{ destinationId: string }>();

  // Scroll to top on destination change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [destinationId]);

  // Resolve canonical destination or show curated-preview / not-found state
  const destinationKey = destinationId?.toLowerCase() || "";
  const destination: DestinationData | undefined = destinationKey
    ? getDestinationById(destinationKey)
    : undefined;

  // State for interactive drawers & modals
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [selectedLandmark, setSelectedLandmark] = useState<DestinationLandmark | null>(null);
  const [isInquireModalOpen, setIsInquireModalOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<InquiryContext | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedSeasonIdx, setSelectedSeasonIdx] = useState<number>(0);
  const [openTipIdx, setOpenTipIdx] = useState<number | null>(0);

  const openInquiry = (ctx: Omit<InquiryContext, "destinationName">) => {
    if (!destination) return;
    setInquiryContext({ ...ctx, destinationName: destination.name });
    setIsInquireModalOpen(true);
  };

  // Scrollspy observer for sticky subnav
  useEffect(() => {
    if (!destination) return;
    const handleScroll = () => {
      const sections = [
        "overview",
        "story",
        "privileges",
        "map",
        "landmarks",
        "stays",
        "seasons",
        "logistics",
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
  }, [destination]);

  if (!destination) {
    return (
      <main className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] pt-36 pb-24 px-6 md:px-10 flex items-center justify-center">
        <div className="max-w-xl text-center border border-black/10 bg-white p-10 rounded-[3px] shadow-xs">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8C4A32] mb-3">
            Atlas Edition Notice
          </p>
          <h1 className="font-serif-editorial text-4xl font-normal text-[#1C1B18]">
            Destination Not Found
          </h1>
          <p className="mt-4 text-sm font-light leading-relaxed text-[#5C5751]">
            We couldn&apos;t find a destination dossier for &ldquo;{destinationId}&rdquo;. Explore our five complete India chapters or browse the global regional atlas.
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

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean antialiased selection:bg-[#C4A47C]/30">
      
      {/* ─────────────────────────────────────────────────────────────
          1. HERO & ARCHIVAL MASTHEAD (SECTION: OVERVIEW)
      ───────────────────────────────────────────────────────────── */}
      <section id="overview" className="pt-28 sm:pt-36 pb-12 sm:pb-16 px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* Archival Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.25em] text-[#8C827A] mb-8 font-medium">
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#1C1B18] transition-colors">Home</Link>
            <span className="text-black/25">/</span>
            <Link to="/explore" className="hover:text-[#1C1B18] transition-colors">Where We Operate</Link>
            <span className="text-black/25">/</span>
            <Link to={`/continent/${destination.continentId}`} className="hover:text-[#1C1B18] transition-colors">
              {destination.continentName}
            </Link>
            <span className="text-black/25">/</span>
            <Link to={`/country/${destination.countryId}`} className="hover:text-[#1C1B18] transition-colors">
              {destination.countryName}
            </Link>
            <span className="text-black/25">/</span>
            <span className="text-[#8C4A32] font-semibold">{destination.name}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/5 rounded-[2px] border border-black/10 font-mono text-[10px] text-[#5A554E]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4A47C]" />
            <span>[{destination.coordinates}]</span>
          </div>
        </div>

        {/* Lead Editorial Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          <div className="lg:col-span-8">
            
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10px] font-sans-clean uppercase tracking-[0.3em] font-semibold text-[#8C4A32]">
                {destination.tagline}
              </span>
              <span className="h-px w-8 bg-[#8C4A32]/60" />
            </div>

            <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-normal text-[#1C1B18] tracking-tight leading-[1.06] mb-6">
              {destination.title}
            </h1>

            <p className="text-lg sm:text-xl font-serif-editorial text-[#3D3A34] leading-relaxed max-w-3xl mb-6 font-light">
              {destination.subtitle}
            </p>

            {/* Live Destination HUD Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-black/10">
              <div className="bg-white p-3 rounded-[2px] border border-black/5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#8C827A] block">
                  ALTITUDE
                </span>
                <span className="text-xs font-semibold text-[#1C1B18]">
                  {destination.altitude}
                </span>
              </div>

              <div className="bg-white p-3 rounded-[2px] border border-black/5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#8C827A] block">
                  PRIMARY ERA
                </span>
                <span className="text-xs font-semibold text-[#1C1B18] block leading-snug">
                  {destination.primaryEra}
                </span>
              </div>

              <div className="bg-white p-3 rounded-[2px] border border-black/5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#8C827A] block">
                  OPTIMAL WINDOW
                </span>
                <span className="text-xs font-semibold text-[#8C4A32] truncate block">
                  {destination.bestMonths.split(" ")[0]} – {destination.bestMonths.split(" ")[2] || "Apr"}
                </span>
              </div>

              <div className="bg-white p-3 rounded-[2px] border border-black/5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#8C827A] block">
                  EXPEDITION TYPE
                </span>
                <span className="text-xs font-semibold text-[#C4A47C]">
                  Tailor-Made Route
                </span>
              </div>
            </div>

          </div>

          {/* Right Action Callout */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 pt-2">
            <Link
              to={`/book?destination=${destination.id}`}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#E06D44] hover:bg-[#C95932] text-white text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 shadow-md hover:shadow-lg rounded-[2px] cursor-pointer whitespace-nowrap"
            >
              Plan This Journey →
            </Link>
            <button
              type="button"
              onClick={() => openInquiry({ title: destination.name, type: "destination", subtitle: destination.tagline })}
              className="text-[11px] text-[#8C827A] hover:text-[#1C1B18] font-sans-clean tracking-wider uppercase underline underline-offset-4 cursor-pointer"
            >
              Inquire About This Chapter
            </button>
          </div>
        </div>

        {/* Asymmetrical Editorial Magazine Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          
          {/* Main Large Frame (Left 7 Cols) */}
          {destination.heroGallery[0] && (
            <div
              onClick={() => setLightboxIndex(0)}
              className="lg:col-span-7 group relative overflow-hidden bg-neutral-900 shadow-sm rounded-[3px] border border-black/5 min-h-[360px] lg:min-h-[480px] cursor-pointer"
            >
              <img
                src={destination.heroGallery[0].url}
                alt={destination.heroGallery[0].caption}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-3.5 left-3.5 bg-black/60 backdrop-blur-xs px-3 py-1 rounded-[1px] text-[10px] font-mono tracking-widest text-[#C4A47C] uppercase">
                FEATURED ARCHIVAL FRAME · 01 / 04
              </div>
              <div className="absolute top-3.5 right-3.5 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-xs px-2.5 py-1 rounded-[1px] text-[9px] font-mono tracking-widest text-white uppercase flex items-center gap-1.5 pointer-events-none">
                <span>🔍</span>
                <span>Examine Archival Frame</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-6 sm:p-8">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#C4A47C] uppercase block mb-1">
                    LANDMARK PERSPECTIVE
                  </span>
                  <p className="text-sm sm:text-base font-serif-editorial text-white/95 leading-snug max-w-xl">
                    {destination.heroGallery[0].caption}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Right Column with 3 Staggered Frames (Right 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            {destination.heroGallery[1] && (
              <div
                onClick={() => setLightboxIndex(1)}
                className="group relative overflow-hidden bg-neutral-900 shadow-sm rounded-[3px] border border-black/5 flex-1 min-h-[220px] cursor-pointer"
              >
                <img
                  src={destination.heroGallery[1].url}
                  alt={destination.heroGallery[1].caption}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-2.5 left-2.5 bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded-[1px] text-[9px] font-mono tracking-widest text-white/90 uppercase">
                  02 / 04
                </div>
                <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-xs px-2 py-0.5 rounded-[1px] text-[8px] font-mono tracking-widest text-white uppercase flex items-center gap-1 pointer-events-none">
                  <span>🔍</span>
                  <span>Zoom</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-4">
                  <p className="text-xs font-sans-clean font-medium text-white/95 leading-tight">
                    {destination.heroGallery[1].caption}
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Row: 2 Split Frames */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5 flex-1 min-h-[220px]">
              {destination.heroGallery.slice(2, 4).map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setLightboxIndex(idx + 2)}
                  className="group relative overflow-hidden bg-neutral-900 shadow-sm rounded-[3px] border border-black/5 h-full min-h-[190px] cursor-pointer"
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
                  <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-xs px-2 py-0.5 rounded-[1px] text-[8px] font-mono tracking-widest text-white uppercase flex items-center gap-1 pointer-events-none">
                    <span>🔍</span>
                    <span>Zoom</span>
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
          2. STICKY IN-PAGE SUBNAV
      ───────────────────────────────────────────────────────────── */}
      <nav className="sticky top-16 sm:top-20 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-y border-black/10 transition-all duration-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-1 sm:gap-3 lg:gap-4 py-3.5 min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {[
              { id: "overview", label: "Overview" },
              { id: "story", label: "Story" },
              { id: "privileges", label: "Highlights" },
              { id: "map", label: "Atlas" },
              { id: "landmarks", label: "Monuments" },
              { id: "stays", label: "Sanctuaries" },
              { id: "seasons", label: "Seasons" },
              { id: "logistics", label: "Logistics" },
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

          <div className="hidden lg:flex items-center shrink-0">
            <button
              onClick={() => setIsInquireModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#1C1B18] hover:bg-[#E06D44] text-white text-[11px] uppercase tracking-[0.18em] font-medium transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
            >
              <span>Inquire</span>
              <span>→</span>
            </button>
          </div>

        </div>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          3. THE SOUL OF THE LAND (SECTION: STORY)
      ───────────────────────────────────────────────────────────── */}
      <section id="story" className="py-20 sm:py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Lead Quote & Pull-Out Archive */}
          <div className="lg:col-span-5 bg-white border-l-2 border-l-[#C4A47C] border border-black/10 p-8 sm:p-10 rounded-[2px] shadow-xs">
            <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#8C4A32] block mb-3">
              CURATORIAL PERSPECTIVE
            </span>
            <blockquote className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] leading-snug italic font-normal mb-4">
              "{destination.leadQuote}"
            </blockquote>
            <cite className="text-xs font-mono uppercase tracking-wider text-[#8C827A] not-italic block">
              — {destination.quoteAuthor}
            </cite>
          </div>

          {/* Right Column: Deep Narrative Prose & Expandable Archive */}
          <div className="lg:col-span-7">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2 block">
              THE HISTORICAL FABRIC
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1C1B18] mb-6">
              A Living Tapestry of Stone, Faith & Empire
            </h2>

            <div className="space-y-4 text-sm sm:text-base font-sans-clean text-[#4A453F] leading-relaxed font-light mb-6">
              {destination.overviewParagraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            {/* Expandable Deep History Drawer */}
            {isHistoryOpen && (
              <div className="mt-6 space-y-4 text-sm font-sans-clean text-[#5A554E] leading-relaxed border-t border-black/10 pt-6 animate-fadeIn">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C4A47C] font-semibold block">
                  ARCHIVAL CHRONICLES & STRATEGIC EVOLUTION
                </span>
                {destination.extendedHistory.map((hist, hIdx) => (
                  <p key={hIdx}>{hist}</p>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsHistoryOpen(!isHistoryOpen)}
              className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#8C4A32] hover:text-[#1C1B18] transition-colors cursor-pointer"
            >
              <span>{isHistoryOpen ? "Collapse historical chronicles" : "Expand archival history & chronicles"}</span>
              <span className="text-base font-bold leading-none">{isHistoryOpen ? "⊟" : "⊞"}</span>
            </button>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. ELARA SIGNATURE VIP PRIVILEGES (SECTION: PRIVILEGES)
      ───────────────────────────────────────────────────────────── */}
      <section id="privileges" className="py-20 sm:py-28 bg-[#142328] text-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#C4A47C] font-semibold block mb-3">
              BEYOND THE PUBLIC GATES
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-white mb-4">
              ELARA Signature Privileges
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-light font-sans-clean">
              Signature cultural experiences, architectural highlights, and regional visits featured in this chapter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {destination.privileges.map((privilege) => (
              <div
                key={privilege.id}
                className="bg-white/5 border border-white/10 p-8 rounded-[2px] flex flex-col justify-between hover:border-[#C4A47C]/50 transition-colors shadow-sm h-full"
              >
                <div>
                  <div className="w-12 h-12 rounded-full border border-[#C4A47C]/40 flex items-center justify-center text-xl mb-6 bg-white/5">
                    {privilege.icon || "👑"}
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#C4A47C] font-semibold block mb-2">
                    {privilege.subtitle}
                  </span>
                  <h3 className="font-serif-editorial text-2xl text-white font-normal mb-3 leading-snug min-h-[56px] flex items-center">
                    {privilege.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-white/70 font-sans-clean leading-relaxed font-light min-h-[72px]">
                    {privilege.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#C4A47C]">
                    CHAPTER HIGHLIGHT
                  </span>
                  <button
                    type="button"
                    onClick={() => openInquiry({ title: privilege.title, type: "privilege", subtitle: privilege.subtitle })}
                    className="text-[10px] uppercase font-mono tracking-wider text-[#C4A47C] hover:text-white transition-colors cursor-pointer flex items-center gap-1 font-semibold"
                  >
                    <span>Request Access</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. INTERACTIVE REGIONAL ATLAS (SECTION: MAP)
      ───────────────────────────────────────────────────────────── */}
      <section id="map" className="py-20 sm:py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2">
            GEOGRAPHIC NAVIGATION & MONUMENTS
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18]">
            Regional Expedition Atlas
          </h2>
          <p className="text-sm text-[#5A554E] font-sans-clean mt-2 max-w-xl font-light">
            Explore key citadels, sacred viewpoints, and handpicked palace sanctuaries across {destination.name}.
          </p>
        </div>

        <DestinationMicroMap
          center={destination.mapCenter}
          zoom={destination.mapZoom}
          markers={destination.mapMarkers}
          destinationName={destination.name}
        />
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. KEY MONUMENTS & MONOLITHS (SECTION: LANDMARKS)
      ───────────────────────────────────────────────────────────── */}
      <section id="landmarks" className="py-20 sm:py-28 bg-[#FAF8F5] border-t border-black/10 px-6 md:px-12 max-w-7xl mx-auto">
        
        <div className="mb-12 pb-6 border-b border-black/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2">
              MONUMENTAL STONE CRAFT
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18]">
              Principal Monuments & Citadels
            </h2>
          </div>
          <span className="text-xs text-[#8C827A] font-sans-clean">
            100% Unique Verified Imagery · Historical Archives
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {destination.landmarks.map((landmark) => (
            <article
              key={landmark.id}
              className="group bg-white border border-black/10 rounded-[2px] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-full"
            >
              <div className="flex flex-col flex-1">
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 flex-shrink-0">
                  <img
                    src={landmark.image}
                    alt={landmark.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#1C1B18]/90 backdrop-blur-xs px-3 py-1 text-[10px] font-sans-clean font-medium uppercase tracking-[0.18em] text-[#C4A47C] rounded-[1px]">
                    {landmark.era}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs px-3 py-1 text-[10px] font-sans-clean text-white/90 rounded-[1px]">
                    📍 {landmark.location}
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif-editorial text-2xl sm:text-[26px] font-normal text-[#1C1B18] mb-3 group-hover:text-[#8C4A32] transition-colors leading-snug min-h-[64px] flex items-center">
                      {landmark.name}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-[#5A554E] font-sans-clean leading-relaxed mb-4 font-light min-h-[60px]">
                      {landmark.description}
                    </p>
                  </div>

                  <div className="mb-4 pt-3 border-t border-black/5 mt-auto">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C827A] block mb-1">
                      HISTORICAL SIGNIFICANCE
                    </span>
                    <p className="text-xs text-[#3D3A34] font-sans-clean leading-relaxed min-h-[48px]">
                      {landmark.historicalSignificance}
                    </p>
                  </div>
                </div>
              </div>

              {/* Privilege Box */}
              <div className="p-6 sm:p-8 pt-0">
                <div className="bg-[#FAF8F5] border-l-2 border-l-[#C4A47C] p-4 rounded-[2px] border border-black/5 min-h-[72px] flex flex-col justify-center">
                  <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-[#8C4A32] block mb-1">
                    ELARA SIGNATURE ACCESS
                  </span>
                  <p className="text-xs text-[#2A2723] font-sans-clean leading-relaxed">
                    {landmark.elaraPrivilege}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedLandmark(landmark)}
                    className="text-xs uppercase tracking-[0.18em] font-semibold text-[#8C4A32] hover:text-[#1C1B18] transition-colors cursor-pointer"
                  >
                    Examine Monument Dossier →
                  </button>
                  <span className="text-[10px] font-mono text-[#8C827A]">
                    [{landmark.coordinates[0].toFixed(2)}°N, {landmark.coordinates[1].toFixed(2)}°E]
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. ROYAL SANCTUARIES & PALACES (SECTION: STAYS)
      ───────────────────────────────────────────────────────────── */}
      <section id="stays" className="py-20 sm:py-28 bg-[#F5EFE6] border-t border-black/10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-12 pb-6 border-b border-black/10">
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2">
              CURATED RESIDENCY COLLECTION
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18]">
              Handpicked Royal Palaces & Stays
            </h2>
            <p className="text-sm text-[#5A554E] font-sans-clean mt-2 max-w-2xl font-light">
              Featured stays highlight historic residences, waterfront forts, and regional wilderness lodges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {destination.stays.map((stay) => (
              <div
                key={stay.id}
                className="group bg-white border border-black/10 rounded-[2px] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-full"
              >
                <div className="flex flex-col flex-1">
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 flex-shrink-0">
                    <img
                      src={stay.image}
                      alt={stay.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#1C1B18]/90 backdrop-blur-xs px-3 py-1 text-[10px] font-mono tracking-widest text-[#C4A47C] rounded-[1px]">
                      {stay.heritageRating}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C4A32] font-semibold block mb-1">
                        {stay.estateType} · {stay.location}
                      </span>
                      <h3 className="font-serif-editorial text-2xl sm:text-[26px] font-normal text-[#1C1B18] mb-3 group-hover:text-[#8C4A32] transition-colors leading-snug min-h-[56px] flex items-center">
                        {stay.name}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#5A554E] font-sans-clean leading-relaxed mb-4 font-light min-h-[60px]">
                        {stay.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-black/5 mt-auto">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C827A] block mb-1">
                        SIGNATURE SUITE
                      </span>
                      <p className="text-xs font-semibold text-[#1C1B18] font-sans-clean min-h-[40px] flex items-center">
                        {stay.signatureSuite}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-0">
                  <div className="pt-3 border-t border-black/5 flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-[#8C4A32]">
                      {stay.pricePerNight}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openInquiry({
                          title: stay.name,
                          type: "stay",
                          subtitle: `${stay.estateType} · ${stay.location}`,
                          price: stay.pricePerNight
                        })}
                        className="text-[11px] uppercase tracking-[0.14em] text-[#8C827A] hover:text-[#1C1B18] transition-colors cursor-pointer hidden sm:inline"
                      >
                        Inquire
                      </button>
                      <Link
                        to={`/book?destination=${destination.id}&stay=${stay.id}`}
                        className="text-xs uppercase tracking-[0.18em] font-semibold text-[#8C4A32] hover:text-[#1C1B18] transition-colors"
                      >
                        Reserve Suite →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. SEASONS & CULTURAL CALENDAR (SECTION: SEASONS)
      ───────────────────────────────────────────────────────────── */}
      <section id="seasons" className="py-20 sm:py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2">
            CLIMATE & RITUALS
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18]">
            Seasonal Windows & Cultural Festivals
          </h2>
        </div>

        {/* 3 Climate Seasons with Interactive Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {destination.seasonalGuide.map((season, sIdx) => {
            const isSelected = selectedSeasonIdx === sIdx;
            return (
              <div
                key={sIdx}
                onClick={() => setSelectedSeasonIdx(sIdx)}
                className={`p-6 sm:p-7 rounded-[2px] transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-white border-2 border-[#8C4A32] shadow-md ring-1 ring-[#8C4A32]/20 scale-[1.01]"
                    : "bg-white/80 hover:bg-white border border-black/10 hover:border-black/30 shadow-xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C4A32] font-semibold">
                      {season.months}
                    </span>
                    {isSelected && (
                      <span className="text-[9px] font-mono uppercase tracking-widest bg-[#8C4A32] text-white px-2 py-0.5 rounded-[1px] font-medium">
                        ACTIVE WINDOW
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif-editorial text-2xl text-[#1C1B18] font-normal mb-2">
                    {season.season}
                  </h3>
                  <span className="inline-block text-xs font-mono text-[#5A554E] bg-black/5 px-2.5 py-1 rounded-[1px] mb-4">
                    🌡️ {season.temperature}
                  </span>
                  <p className="text-xs text-[#5A554E] font-sans-clean leading-relaxed font-light mb-4">
                    {season.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-[#8C827A] block mb-0.5">
                      IDEAL FOR:
                    </span>
                    <p className="text-xs text-[#1C1B18] font-medium font-sans-clean">
                      {season.idealFor}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Curated Seasonal Advisory & Concierge Booking Box */}
        {destination.seasonalGuide[selectedSeasonIdx] && (
          <div className="mb-12 bg-white border border-[#C4A47C]/40 p-6 sm:p-8 rounded-[3px] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#8C4A32] font-semibold uppercase tracking-widest">
                  CURATOR'S SEASONAL ADVISORY
                </span>
                <span className="text-black/30">·</span>
                <span className="text-xs font-mono text-[#1C1B18] font-bold">
                  {destination.seasonalGuide[selectedSeasonIdx].season} ({destination.seasonalGuide[selectedSeasonIdx].months})
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#4A453F] font-sans-clean leading-relaxed font-light">
                Recommended Attire: Breathable natural cottons & linens for day exploration, fine cashmere wraps or light fleece for dawn fortress & boat ascents, and respectful modest attire for sanctum visits.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openInquiry({
                title: `${destination.name} · ${destination.seasonalGuide[selectedSeasonIdx].season}`,
                type: "destination",
                subtitle: `Travel Window: ${destination.seasonalGuide[selectedSeasonIdx].months}`
              })}
              className="px-6 py-3.5 bg-[#1C1B18] hover:bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-[2px] transition-colors whitespace-nowrap shadow-xs cursor-pointer flex-shrink-0"
            >
              Inquire For This Window →
            </button>
          </div>
        )}

        {/* Cultural Festivals */}
        <div className="bg-[#FAF8F5] border border-black/10 rounded-[3px] p-8 sm:p-10">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C4A32] font-semibold block mb-2">
            LIVING TRADITIONS & SACRED GATHERINGS
          </span>
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#1C1B18] mb-6">
            Annual Cultural Calendar
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destination.culturalFestivals.map((fest, fIdx) => (
              <div key={fIdx} className="bg-white p-5 rounded-[2px] border border-black/5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-serif-editorial text-lg font-normal text-[#1C1B18]">
                    {fest.name}
                  </h4>
                  <span className="text-[10px] font-mono text-[#8C4A32] uppercase font-semibold">
                    {fest.month}
                  </span>
                </div>
                <p className="text-xs text-[#5A554E] font-sans-clean leading-relaxed font-light">
                  {fest.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. LOGISTICS & PRACTICAL INTELLIGENCE (SECTION: LOGISTICS)
      ───────────────────────────────────────────────────────────── */}
      <section id="logistics" className="py-20 sm:py-28 bg-[#F2EDE4] border-t border-black/10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C4A32] font-semibold mb-2">
                CURATORIAL ADVICE
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18] mb-4">
                Journey Logistics &amp; Planning Notes
              </h2>
              <p className="text-sm font-sans-clean text-[#5A554E] leading-relaxed mb-6 font-light">
                Key practical notes on seasonal timing, regional connections, and route pacing. Specific arrangements are confirmed after inquiry review.
              </p>

              <button
                onClick={() => setIsInquireModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#1C1B18] hover:text-[#E06D44] transition-colors"
              >
                <span>Inquire About This Route</span>
                <span>→</span>
              </button>
            </div>

            {/* Accordion Drawer */}
            <div className="lg:col-span-7 divide-y divide-black/10 border-y border-black/10 bg-white/80 backdrop-blur-xs rounded-[2px] shadow-xs">
              {destination.practicalTips.map((tip, tIdx) => {
                const isOpen = openTipIdx === tIdx;
                return (
                  <div key={tIdx} className="transition-colors">
                    <button
                      type="button"
                      onClick={() => setOpenTipIdx(isOpen ? null : tIdx)}
                      className="w-full py-5 px-6 sm:px-8 flex items-center justify-between text-left cursor-pointer hover:bg-black/2.5 transition-colors"
                    >
                      <h3 className="font-serif-editorial text-xl font-normal text-[#1C1B18]">
                        {tip.title}
                      </h3>
                      <div className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center text-sm font-semibold text-black/60">
                        {isOpen ? "−" : "+"}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 sm:px-8 pb-6 text-xs sm:text-sm text-[#4A453F] font-sans-clean leading-relaxed animate-fadeIn font-light">
                        {tip.content}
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
          10. PRE-FOOTER INQUIRY BANNER
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-[#142328] text-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#C4A47C] font-semibold block mb-2">
              BESPOKE EXPEDITION CURATION
            </span>
            <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-white">
              Ready to explore {destination.name}?
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-light mt-1">
              Submit a trip inquiry to start shaping an itinerary around this chapter.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            <Link
              to={`/book?destination=${destination.id}`}
              className="w-full sm:w-auto px-8 py-4 bg-[#E06D44] hover:bg-[#C95932] text-white text-xs uppercase tracking-[0.24em] font-semibold transition-all duration-300 rounded-[2px] text-center"
            >
              Reserve Expedition →
            </Link>
            <button
              onClick={() => openInquiry({ title: destination.name, type: "destination", subtitle: destination.tagline })}
              className="w-full sm:w-auto px-6 py-4 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#070E10] text-xs uppercase tracking-[0.24em] font-semibold transition-all duration-300 rounded-[2px] cursor-pointer"
            >
              Inquire
            </button>
            <Link
              to={`/country/${destination.countryId}`}
              className="w-full sm:w-auto px-6 py-4 border border-white/20 hover:border-white text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors rounded-[2px] text-center"
            >
              ← Back to {destination.countryName}
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          11. BESPOKE CONCIERGE INQUIRY DRAWER (CONTEXT-AWARE)
      ───────────────────────────────────────────────────────────── */}
      <BespokeInquiryDrawer
        isOpen={isInquireModalOpen}
        onClose={() => setIsInquireModalOpen(false)}
        context={inquiryContext}
      />

      {/* ─────────────────────────────────────────────────────────────
          12. ARCHIVAL HIGH-RESOLUTION LIGHTBOX (FULLSCREEN ATLAS)
      ───────────────────────────────────────────────────────────── */}
      <ArchivalLightbox
        images={destination.heroGallery}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
        destinationName={destination.name}
      />

      {/* ─────────────────────────────────────────────────────────────
          13. MODAL: LANDMARK ARCHITECTURAL DOSSIER
      ───────────────────────────────────────────────────────────── */}
      {selectedLandmark && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#FAF8F5] text-[#1C1B18] rounded-[2px] shadow-2xl overflow-hidden border border-black/10 max-h-[90vh] flex flex-col">
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900">
              <img
                src={selectedLandmark.image}
                alt={selectedLandmark.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedLandmark(null)}
                className="absolute top-4 right-4 bg-black/60 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg hover:bg-black transition-colors cursor-pointer"
              >
                ✕
              </button>
              <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-xs px-3 py-1 text-[10px] font-mono uppercase text-[#C4A47C]">
                {selectedLandmark.era}
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C4A32] font-semibold block mb-1">
                  📍 {selectedLandmark.location} · [{selectedLandmark.coordinates[0]}°N, {selectedLandmark.coordinates[1]}°E]
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] font-normal">
                  {selectedLandmark.name}
                </h3>
              </div>

              <p className="text-sm font-sans-clean text-[#4A453F] leading-relaxed font-light">
                {selectedLandmark.description}
              </p>

              <div className="bg-white p-4 border border-black/10 rounded-[2px]">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold block mb-1">
                  HISTORICAL SIGNIFICANCE
                </span>
                <p className="text-xs text-[#2A2723] font-sans-clean leading-relaxed">
                  {selectedLandmark.historicalSignificance}
                </p>
              </div>

              <div className="bg-[#FAF8F5] p-4 border-l-2 border-l-[#C4A47C] border border-black/5 rounded-[2px]">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C4A32] font-semibold block mb-1">
                  ELARA CHAPTER HIGHLIGHTS &amp; OPTIONS
                </span>
                <p className="text-xs text-[#2A2723] font-sans-clean leading-relaxed">
                  {selectedLandmark.elaraPrivilege}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const l = selectedLandmark;
                    setSelectedLandmark(null);
                    openInquiry({
                      title: l.name,
                      type: "landmark",
                      subtitle: `Monument Focus · ${l.location}`
                    });
                  }}
                  className="px-6 py-3 bg-[#E06D44] hover:bg-[#C95932] text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-[2px] transition-colors cursor-pointer"
                >
                  Inquire About This Site
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DestinationPage;
