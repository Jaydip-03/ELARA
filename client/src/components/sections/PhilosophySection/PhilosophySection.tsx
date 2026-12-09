import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  EditorialReveal,
  LUXURY_EASE,
  StaggerGroup,
  StaggerItem,
} from "../../common/EditorialMotion";

const MANIFESTO_PILLARS = [
  {
    number: "01",
    title: "Rare Cultural Access",
    description:
      "Early-morning entry to historic monuments, regional museums, and living sanctuaries.",
  },
  {
    number: "02",
    title: "Cultural Context",
    description:
      "Routes framed around architectural history, regional heritage, and living traditions.",
  },
  {
    number: "03",
    title: "Heritage Guardianship",
    description:
      "Direct patronage toward architectural restoration and local artisan lineages.",
  },
];

interface ArchivalPlate {
  id: string;
  plateNumber: string;
  href: string;
  title: string;
  location: string;
  coordinates: string;
  era: string;
  image: string;
}

const ARCHIVAL_PLATES: ArchivalPlate[] = [
  {
    id: "angkor",
    plateNumber: "PLATE I",
    href: "/country/cambodia",
    title: "Dawn Silence at Angkor Wat",
    location: "Siem Reap, Cambodia",
    coordinates: "13.4125° N, 103.8670° E",
    era: "12th Century Khmer Empire",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "varanasi",
    plateNumber: "PLATE II",
    href: "/destination/sacred-ganges",
    title: "Dawn Rituals Along the Sacred Ghats",
    location: "Varanasi, India",
    coordinates: "25.3176° N, 83.0062° E",
    era: "Living Antiquity · Volume I",
    image: "/images/destinations/ganges_aarti.jpg",
  },
  {
    id: "rome",
    plateNumber: "PLATE III",
    href: "/country/italy",
    title: "Classical Antiquity at Blue Hour",
    location: "Rome, Italy",
    coordinates: "41.8902° N, 12.4922° E",
    era: "Imperial Mediterranean",
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop",
  },
];

const PhilosophySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePlateIdx, setActivePlateIdx] = useState(0);

  const activePlate = ARCHIVAL_PLATES[activePlateIdx];
  const nextPlate = () =>
    setActivePlateIdx((prev) => (prev + 1) % ARCHIVAL_PLATES.length);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative bg-[#FAF8F5] text-[#1C1B18] py-24 sm:py-36 px-6 md:px-10 overflow-hidden"
    >
      {/* Subtle Topographic Dot Grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#1C1B18_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

      {/* Continuing Gold Hairline from Hero Scroll Cue */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1.5px] h-16 bg-gradient-to-b from-[#C4A47C]/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        {/* Top Archival Folio Header Strip */}
        <EditorialReveal className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8C4A32] font-sans-clean">
              The Elara Manifesto
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#8C827A]">
            Folio I · Philosophy of Slow Discovery
          </span>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Column: Editorial Philosophy & Storytelling */}
          <EditorialReveal className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.06] tracking-tight text-[#1C1B18]">
              Unveiling the world&apos;s most{" "}
              <span className="italic font-normal text-[#8C4A32]">
                profound sanctuaries
              </span>{" "}
              and living traditions.
            </h2>

            {/* Signature Pull-Quote */}
            <blockquote className="mt-8 border-l-2 border-[#C4A47C] pl-5 py-1">
              <p className="font-serif-editorial text-xl sm:text-2xl italic leading-snug text-[#3D3A34]">
                &ldquo;We do not collect stamped passports; we enter living lineages with patience, scholarship, and reverence.&rdquo;
              </p>
            </blockquote>

            {/* Narrative Storytelling */}
            <div className="mt-7 space-y-4 max-w-2xl">
              <p className="text-base sm:text-[17px] leading-relaxed text-[#4A453F] font-sans-clean font-light">
                Travel should be an act of cultural discovery, never passive
                consumption. ELARA grants curious patrons unhurried access to
                UNESCO monuments, sacred architecture, and centuries-old
                craft traditions.
              </p>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#78726A] font-sans-clean font-light">
                Every expedition is shaped alongside local historians, master
                artisans, and conservation guardians—ensuring journeys that are
                intellectually rich and directly protective of the communities
                who safeguard our shared heritage.
              </p>
            </div>

            {/* 3 Interactive Editorial Pillars */}
            <StaggerGroup className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-black/10">
              {MANIFESTO_PILLARS.map((pillar) => (
                <StaggerItem
                  key={pillar.number}
                  className="group relative rounded-[3px] border border-black/10 bg-white/70 p-5 transition-all duration-300 hover:border-[#C4A47C] hover:bg-white hover:shadow-sm"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-[#C4A47C] transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="font-serif-editorial text-2xl text-[#C4A47C] font-normal tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1C1B18] font-sans-clean">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#6B655E] leading-relaxed font-sans-clean font-light">
                    {pillar.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Action CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/explore"
                className="group inline-flex items-center gap-3 rounded-[2px] bg-[#132229] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white shadow-sm transition-all duration-300 hover:bg-[#C4A47C] hover:text-[#132229]"
              >
                <span>Discover Our Heritage Atlas</span>
                <svg
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>

              <Link
                to="/country/india"
                className="inline-flex items-center gap-2 border border-black/20 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1B18] transition-colors hover:border-[#1C1B18] rounded-[2px]"
              >
                <span>Read Volume I: India</span>
              </Link>
            </div>
          </EditorialReveal>

          {/* Right Column: Interactive Archival Plate Deck */}
          <EditorialReveal delay={0.12} className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Rotating Circular Archival Crest Seal */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="absolute -top-7 -right-5 z-30 hidden sm:flex h-24 w-24 items-center justify-center rounded-full bg-[#FAF8F5] shadow-md border border-[#C4A47C]/40 pointer-events-none"
              >
                <svg viewBox="0 0 100 100" className="h-20 w-20 text-[#8C4A32]">
                  <defs>
                    <path
                      id="elaraSealPath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current text-[8.3px] font-mono uppercase tracking-[0.22em]">
                    <textPath href="#elaraSealPath">
                      ELARA · LIVING HERITAGE · ARCHIVE ·
                    </textPath>
                  </text>
                </svg>
                <span className="absolute h-2 w-2 rounded-full bg-[#C4A47C]" />
              </motion.div>

              {/* Layered Back Plates (Tactile Stack Depth) */}
              <div className="relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2deg] rounded-[3px] border border-[#C4A47C]/40 bg-[#EFECE6] pointer-events-none" />
                <div className="absolute inset-0 -translate-x-2 translate-y-2 -rotate-[1.5deg] rounded-[3px] border border-black/10 bg-[#F5F2EB] pointer-events-none" />

                {/* Active Interactive Archival Plate */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-[#132229] shadow-2xl border border-black/10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePlate.id}
                      initial={{ opacity: 0, scale: 1.05, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, y: -10 }}
                      transition={{ duration: 0.55, ease: LUXURY_EASE }}
                      className="relative h-full w-full"
                    >
                      <img
                        src={activePlate.image}
                        alt={activePlate.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C171A]/90 via-[#0C171A]/20 to-black/25" />

                      {/* Top Left Plate Tag */}
                      <div className="absolute top-5 left-5 flex items-center gap-2">
                        <span className="rounded-[2px] bg-[#132229]/85 backdrop-blur-md px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C4A47C] border border-white/15">
                          {activePlate.plateNumber} · {activePlate.era}
                        </span>
                      </div>

                      {/* Bottom Unobstructed Archival Caption + Chapter Link */}
                      <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white">
                        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E8DCC9]">
                          {activePlate.coordinates} · {activePlate.location}
                        </p>
                        <h3 className="mt-1.5 font-serif-editorial text-2xl sm:text-3xl font-normal leading-snug text-white">
                          {activePlate.title}
                        </h3>
                        <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
                          <Link
                            to={activePlate.href}
                            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C4A47C] hover:text-white transition-colors"
                          >
                            <span>Open Chapter</span>
                            <span aria-hidden="true">→</span>
                          </Link>

                          <button
                            type="button"
                            onClick={nextPlate}
                            className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-[#C4A47C] hover:bg-[#C4A47C] hover:text-[#132229] cursor-pointer"
                          >
                            <span>Next Plate</span>
                            <span aria-hidden="true">↻</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Plate Selector Tabs */}
              <div className="mt-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {ARCHIVAL_PLATES.map((plate, idx) => {
                    const isActive = idx === activePlateIdx;
                    return (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => setActivePlateIdx(idx)}
                        className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] rounded-[2px] border transition-all cursor-pointer ${
                          isActive
                            ? "border-[#132229] bg-[#132229] text-[#C4A47C]"
                            : "border-black/10 bg-white/60 text-[#5C5751] hover:border-[#C4A47C]"
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C827A]">
                  Interactive Archive · Click to Cycle
                </span>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
