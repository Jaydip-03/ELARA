import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { EditorialReveal, LUXURY_EASE } from "../../common/EditorialMotion";

interface ThemeCollection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  countLabel: string;
  image: string;
  href: string;
}

const THEME_COLLECTIONS: ThemeCollection[] = [
  {
    id: "heritage",
    number: "01",
    title: "Royal Citadels & Palaces",
    subtitle: "Rock-cut sanctuaries, classical monuments & Rajasthan courts",
    countLabel: "Global Heritage",
    image: "/images/destinations/maratha_ellora_kailasa.jpg",
    href: "/explore?theme=heritage",
  },
  {
    id: "wildlife",
    number: "02",
    title: "Wildlife & Wilderness",
    subtitle: "Serengeti migrations, Okavango deltas & Indian tiger corridors",
    countLabel: "Conservation",
    image: "/images/destinations/india_tiger_wilderness.jpg",
    href: "/explore?theme=wildlife",
  },
  {
    id: "sacred",
    number: "03",
    title: "Sacred Rivers & Monasteries",
    subtitle: "Varanasi ghats, Kyoto pathways & Himalayan gompas",
    countLabel: "Living Traditions",
    image: "/images/destinations/ladakh_thiksey.jpg",
    href: "/explore?theme=sacred",
  },
];

const ThemeCollectionsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(THEME_COLLECTIONS[0].id);
  const current =
    THEME_COLLECTIONS.find((t) => t.id === activeId) || THEME_COLLECTIONS[0];

  return (
    <section className="relative bg-[#F2EFE9] text-[#1C1B18] py-20 sm:py-28 px-6 md:px-10 border-y border-black/10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8C4A32] mb-3">
              Curated by Discipline
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#1C1B18] leading-[1.06]">
              Explore by{" "}
              <span className="italic text-[#8C4A32]">living theme.</span>
            </h2>
          </div>
          <Link
            to="/explore"
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1B18] border-b border-[#C4A47C] pb-1 hover:text-[#8C4A32] transition-colors self-start md:self-auto"
          >
            Explore the atlas →
          </Link>
        </EditorialReveal>

        {/* Box-Free Editorial Index + Crossfading Full-Bleed Image Spread */}
        <div className="flex flex-col lg:flex-row items-stretch gap-10 lg:gap-14">
          {/* Left 45%: Borderless Hairline Discipline Index */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {THEME_COLLECTIONS.map((item) => {
                const isActive = item.id === current.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActiveId(item.id)}
                    className="group py-6 sm:py-7 transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        className="text-left flex items-baseline gap-4 cursor-pointer focus:outline-none"
                      >
                        <span
                          className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                            isActive ? "text-[#8C4A32] font-semibold" : "text-[#8C827A]"
                          }`}
                        >
                          {item.number}
                        </span>
                        <h3
                          className={`font-serif-editorial text-2xl sm:text-3xl font-normal transition-colors ${
                            isActive
                              ? "text-[#1C1B18]"
                              : "text-[#6B655E] group-hover:text-[#1C1B18]"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </button>

                      <Link
                        to={item.href}
                        aria-label={`Explore ${item.title}`}
                        className={`text-sm transition-all duration-300 shrink-0 ${
                          isActive
                            ? "text-[#8C4A32] translate-x-0 opacity-100"
                            : "text-[#8C827A] -translate-x-1 opacity-60 group-hover:opacity-100 group-hover:translate-x-0"
                        }`}
                      >
                        →
                      </Link>
                    </div>

                    <div className="mt-2.5 pl-9 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs sm:text-sm font-light text-[#5C5751] leading-relaxed max-w-md">
                        {item.subtitle}
                      </p>
                      {isActive && (
                        <Link
                          to={item.href}
                          className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C4A32] hover:text-[#1C1B18] transition-colors whitespace-nowrap"
                        >
                          View {item.countLabel} →
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 55%: Clean Unboxed Editorial Photograph + Caption Strip */}
          <div className="w-full lg:w-[55%]">
            <Link
              to={current.href}
              className="group block focus:outline-none"
              aria-label={`Explore ${current.title}`}
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#132229]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.5, ease: LUXURY_EASE }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-b border-black/10 pb-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C4A32]">
                  {current.number} · {current.countLabel}
                </p>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors">
                  Explore {current.title} →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThemeCollectionsSection;
