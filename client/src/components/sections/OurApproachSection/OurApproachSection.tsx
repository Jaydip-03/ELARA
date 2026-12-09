import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { EditorialReveal, LUXURY_EASE } from "../../common/EditorialMotion";

interface ApproachTab {
  id: string;
  label: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  ctaText: string;
  ctaLink: string;
}

const APPROACH_TABS: ApproachTab[] = [
  {
    id: "tailor-made",
    label: "Tailor-Made",
    title: "Pacing Shaped Around Curiosity",
    description:
      "Every ELARA itinerary is composed individually—balancing landmark visits, unhurried mornings, and private overland routing around your personal interests.",
    detail:
      "Begin with a conversation about the regions and eras that draw you in, and we assemble the route without fixed group departures.",
    image:
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Evening camp beneath desert cliffs",
    ctaText: "Start a Journey Inquiry",
    ctaLink: "/book",
  },
  {
    id: "specialists",
    label: "Cultural Context",
    title: "History & Local Traditions",
    description:
      "Each chapter pairs architectural landmarks with historical background, seasonal timing, and cultural context across every region.",
    detail:
      "Read background dispatches and practical notes before shaping your route.",
    image:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Field guides in savanna light",
    ctaText: "Explore Our Approach",
    ctaLink: "/about",
  },
  {
    id: "transparent-pricing",
    label: "Clear Structure",
    title: "Structured Route & Stay Previews",
    description:
      "Explore itinerary pacing, heritage stay options, and seasonal windows clearly before submitting a trip inquiry.",
    detail:
      "Volume I in India presents five complete destination chapters and route outlines.",
    image: "/images/destinations/rajasthan_rambagh.jpg",
    imageAlt: "Historic palace courtyard in Jaipur",
    ctaText: "Explore Volume I: India",
    ctaLink: "/country/india",
  },
  {
    id: "responsible-travel",
    label: "Mindful Travel",
    title: "Thoughtful Cultural Pacing",
    description:
      "We highlight unhurried itineraries centered on historic architecture, regional landscapes, and enduring local traditions.",
    detail:
      "Designed for travelers who value depth over rushing between highlights.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Misty ancient forest canopy",
    ctaText: "Read Our Ethos",
    ctaLink: "/about",
  },
];

const OurApproachSection: React.FC = () => {
  const [activeId, setActiveId] = useState(APPROACH_TABS[0].id);
  const current = APPROACH_TABS.find((t) => t.id === activeId) || APPROACH_TABS[0];

  return (
    <section
      id="our-approach"
      className="relative bg-[#FAF8F5] text-[#1C1B18] py-20 sm:py-28 px-6 md:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Manifesto Summary */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-black/10">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8C4A32] mb-3">
              Our Approach
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#1C1B18] leading-[1.08]">
              Travel as{" "}
              <span className="italic text-[#8C4A32]">living discovery.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base font-light leading-relaxed text-[#5C5751]">
            We pair unhurried routing with local scholarship—so every journey
            connects architecture, landscape, and living tradition.
          </p>
        </EditorialReveal>

        {/* Interactive Approach Tabs */}
        <div className="mt-8 flex items-center gap-6 sm:gap-10 overflow-x-auto border-b border-black/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {APPROACH_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`relative whitespace-nowrap py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  isActive ? "text-[#1C1B18]" : "text-[#6B655E] hover:text-[#1C1B18]"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="ourApproachTabLine"
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8C4A32]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-neutral-900 border border-black/10 shadow-sm">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.imageAlt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
              >
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1C1B18] leading-tight">
                  {current.title}
                </h3>
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#4A453F] font-light">
                  {current.description}
                </p>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#6B655E] font-light">
                  {current.detail}
                </p>
                <div className="mt-8">
                  <Link
                    to={current.ctaLink}
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#132229] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C4A47C] hover:text-[#132229]"
                  >
                    <span>{current.ctaText}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurApproachSection;
