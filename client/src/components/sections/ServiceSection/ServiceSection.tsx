import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { EditorialReveal, LUXURY_EASE } from "../../common/EditorialMotion";

interface ServiceTab {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  secondaryText?: string;
  image: string;
  imageAlt: string;
  ctaText: string;
  ctaLink: string;
}

const SERVICE_TABS: ServiceTab[] = [
  {
    id: "tailor-made",
    tabLabel: "TAILOR-MADE",
    title: "Tailor Made Expeditions",
    description:
      "Every journey we create is tailor-made to suit you. We design your itinerary around your interests, preferences and travel style, ensuring a truly personalised and intellectually enriching experience.",
    secondaryText:
      "From custom routing to pacing and dietary preferences, itineraries are shaped around your travel style.",
    image:
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Private campfire with desert mountain panorama at twilight",
    ctaText: "BEGIN BESPOKE INQUIRY",
    ctaLink: "/book",
  },
  {
    id: "expert-guides",
    tabLabel: "EXPERT GUIDES",
    title: "Regional Context &amp; Cultural Framing",
    description:
      "Every chapter pairs architectural landmarks with historical context, seasonal timing, and regional traditions.",
    secondaryText:
      "Explore regional heritage sites, museums, and living craft traditions at an unhurried pace.",
    image:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Indigenous trackers and cultural guides in golden savanna light",
    ctaText: "MEET OUR SPECIALISTS",
    ctaLink: "/about",
  },
  {
    id: "price-promise",
    tabLabel: "PRICE PROMISE",
    title: "Structured Route &amp; Stay Planning",
    description:
      "Explore itinerary outlines, heritage stay tiers, and seasonal options clearly before submitting an inquiry.",
    secondaryText:
      "All final availability and pricing are confirmed individually upon inquiry review.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Exclusive private luxury heritage estate courtyard",
    ctaText: "OUR VALUE PROMISE",
    ctaLink: "/about",
  },
  {
    id: "private-access",
    tabLabel: "CULTURAL ACCESS",
    title: "Thoughtful Monument &amp; Sanctuary Visits",
    description:
      "ELARA highlights early-morning visits, quieter routes, and historic stays suited to unhurried exploration.",
    secondaryText:
      "Enjoy intimate moments of profound silence in the world's most crowded cultural wonders.",
    image:
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Angkor Wat stone corridors in serene early morning light",
    ctaText: "EXPLORE INDIA ATLAS",
    ctaLink: "/country/india",
  },
  {
    id: "carbon-offset",
    tabLabel: "CARBON OFFSET",
    title: "100% Verified Ecological Balance",
    description:
      "We partner with certified global conservation enterprises to offset 100% of the carbon footprint of our flights and overland expeditions. Every journey directly finances indigenous reforestation and habitat defense.",
    secondaryText:
      "Combat deforestation and support wildlife corridors in fragile biodiversity hotspots.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pristine misty emerald ancient forest canopy",
    ctaText: "OUR SUSTAINABILITY",
    ctaLink: "/about",
  },
  {
    id: "giving-back",
    tabLabel: "GIVING BACK",
    title: "Living Heritage & Artisan Guardianship",
    description:
      "We believe luxury travel must safeguard the traditions it explores. A dedicated percentage of every expedition directly funds local artisan apprenticeships, historic monument restoration, and indigenous custodian funds.",
    secondaryText:
      "Ensuring centuries-old artistic practices and cultural stewardship endure for generations to come.",
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Master artisan crafting traditional sacred ceramics",
    ctaText: "OUR HERITAGE PLEDGE",
    ctaLink: "/about",
  },
];

const ServiceSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>("tailor-made");
  const current = SERVICE_TABS.find((t) => t.id === activeTabId) || SERVICE_TABS[0];

  return (
    <section id="our-approach" className="relative bg-[#0E1A1E] text-white py-24 sm:py-32 overflow-hidden border-t border-white/10">
      {/* Subtle topographic contour pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIwLjMiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjAuMyIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjEyIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMC4zIi8+PC9zdmc+')] bg-repeat pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        
        {/* Centered Header (Nelson Travel Style) */}
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-[#C4A47C] font-serif-editorial text-lg tracking-wider select-none">
              →
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight">
              Our Service
            </h2>
            <span className="text-[#C4A47C] font-serif-editorial text-lg tracking-wider select-none">
              ←
            </span>
          </div>

          <p className="text-sm sm:text-base text-white/70 font-sans-clean font-light tracking-wide">
            Tailor-made itineraries, crafted by our specialists
          </p>
        </EditorialReveal>

        {/* Interactive Tab Navigation (Nelson Travel Style) */}
        <div className="relative border-b border-white/15 mb-14 sm:mb-16 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center justify-start lg:justify-center gap-6 sm:gap-10 min-w-max pb-px">
            {SERVICE_TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`relative py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] font-sans-clean transition-colors duration-300 cursor-pointer ${
                    isActive ? "text-white" : "text-white/50 hover:text-white/90"
                  }`}
                >
                  {tab.tabLabel}
                  {/* Active Tab Underline */}
                  {isActive && (
                    <motion.span
                      layoutId="serviceTabUnderline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C4A47C]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Showcase Area (Left: Image / Right: Content) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Landscape Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[16/11] sm:aspect-[4/3] overflow-hidden bg-neutral-900 shadow-2xl rounded-[2px] border border-white/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.imageAlt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: LUXURY_EASE }}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Action */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
              >
                <h3 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
                  {current.title}
                </h3>

                <p className="mt-6 text-sm sm:text-base leading-relaxed text-white/80 font-sans-clean font-light">
                  {current.description}
                </p>

                {current.secondaryText && (
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-white/55 font-sans-clean font-light">
                    {current.secondaryText}
                  </p>
                )}

                {/* Minimal Outlined Button */}
                <div className="mt-9">
                  <Link
                    to={current.ctaLink}
                    className="inline-block border border-white/30 bg-transparent px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white font-sans-clean transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0E1A1E] shadow-sm"
                  >
                    {current.ctaText}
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

export default ServiceSection;
