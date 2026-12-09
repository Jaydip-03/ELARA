import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { EditorialReveal, LUXURY_EASE } from "../../common/EditorialMotion";

interface Expedition {
  id: string;
  number: string;
  continent: string;
  title: string;
  synopsis: string;
  tripStyle: string;
  guests: string;
  price: string;
  duration: string;
  image: string;
  highlights: string[];
  href: string;
}

const EXPEDITIONS: Expedition[] = [
  {
    id: "jordan-petra",
    number: "01",
    continent: "Middle East",
    title: "Jordan: The Rose-Red Nabataean Kingdom",
    synopsis:
      "Early-morning passage through the narrow Siq, desert stargazing in Wadi Rum, and a walk to the monastery of Ad Deir.",
    tripStyle: "Archaeological Expedition",
    guests: "2–4 guests",
    price: "From $14,800 pp",
    duration: "9 nights",
    image:
      "https://images.unsplash.com/photo-1551171129-7ebac0152f60?q=80&w=1400&auto=format&fit=crop",
    highlights: [
      "Pre-dawn visit into Petra's Treasury & Monastery",
      "Desert astronomy camp in Wadi Rum with resident astrophysicist",
      "Roman antiquity walk through Jerash with lead conservator",
    ],
    href: "/continent/asia",
  },
  {
    id: "egypt-thebes",
    number: "02",
    continent: "Africa",
    title: "Egypt: Tombs of the Pharaohs & The Nile",
    synopsis:
      "Visits to the Valley of the Kings, walks through Karnak's Hypostyle Hall, and sailing along the Nile.",
    tripStyle: "Archival Nile Expedition",
    guests: "2–6 guests",
    price: "From $18,200 pp",
    duration: "11 nights",
    image:
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=1400&auto=format&fit=crop",
    highlights: [
      "Guided visit to the Valley of the Kings",
      "Six-night Dahabiya Nile sailing route",
      "Curated visit to the Grand Egyptian Museum",
    ],
    href: "/continent/africa",
  },
  {
    id: "bhutan-tigers-nest",
    number: "03",
    continent: "Asia",
    title: "Bhutan: Sacred Himalayan Cliff Monasteries",
    synopsis:
      "Sunrise hike to Paro Taktsang clinging to vertical granite cliffs, monastic valley visits, and alpine walks.",
    tripStyle: "Monastic Sanctuary Journey",
    guests: "2 guests",
    price: "From $16,400 pp",
    duration: "10 nights",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1400&auto=format&fit=crop",
    highlights: [
      "Early-morning ascent to Paro Taktsang (Tiger's Nest)",
      "Morning visit to Punakha Dzong",
      "Helicopter ridge traverse over the Phobjikha Valley",
    ],
    href: "/country/bhutan",
  },
  {
    id: "guatemala-tikal",
    number: "04",
    continent: "The Americas",
    title: "Guatemala: Tikal & Sacred Mayan Forests",
    synopsis:
      "Ascend Temple IV in darkness to witness jungle dawn over the canopy, followed by archival Mayan stelae translations with resident epigraphers.",
    tripStyle: "Mayan Rainforest Expedition",
    guests: "2–4 guests",
    price: "From $12,900 pp",
    duration: "9 nights",
    image:
      "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=1400&auto=format&fit=crop",
    highlights: [
      "Dawn canopy ascent atop Temple IV in Tikal National Park",
      "Cultural and craft workshop in Lake Atitlán's highlands",
      "Colonial preservation walk in Antigua",
    ],
    href: "/continent/americas",
  },
];

const HeritageExpeditionsSection: React.FC = () => {
  const [selectedExp, setSelectedExp] = useState<Expedition | null>(null);
  const featured = EXPEDITIONS[0];
  const secondary = EXPEDITIONS.slice(1);

  return (
    <section className="relative bg-[#F5F3EF] py-24 sm:py-32 px-6 md:px-10 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-black/10 mb-14">
          <div className="max-w-2xl">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#8C4A32] font-sans-clean font-semibold mb-3">
              Flagship UNESCO Sanctuaries
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#1C1B18] leading-[1.08]">
              Looking for{" "}
              <span className="italic text-[#B3936B]">inspiration?</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5C5751] font-sans-clean font-light">
              Curated itineraries centered on historic monuments, regional traditions, and enduring heritage estates.
            </p>
            <Link
              to="/explore"
              className="shrink-0 inline-flex items-center gap-2 border border-black/20 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1B18] transition-colors hover:border-[#1C1B18] hover:bg-[#1C1B18] hover:text-white"
            >
              <span>Full Atlas</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </EditorialReveal>

        {/* Bento Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Large Split Card (Full Width Top) */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            onClick={() => setSelectedExp(featured)}
            className="lg:col-span-12 group grid grid-cols-1 lg:grid-cols-12 bg-white border border-black/10 hover:border-[#C4A47C] transition-colors duration-500 overflow-hidden shadow-sm cursor-pointer rounded-[3px]"
          >
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-neutral-900">
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute top-5 left-5 bg-[#132229]/90 backdrop-blur-sm text-[#C4A47C] text-[9px] uppercase tracking-[0.24em] font-semibold px-3 py-1.5 rounded-[2px]">
                {featured.continent} · Flagship {featured.number}
              </span>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8C827A] mb-3">
                  {featured.tripStyle} · {featured.duration}
                </p>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors leading-tight">
                  {featured.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#5C5751] font-light leading-relaxed">
                  {featured.synopsis}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6 text-xs font-mono uppercase tracking-[0.15em] text-[#5C5751]">
                  <span>{featured.guests}</span>
                  <span className="text-[#C4A47C]">·</span>
                  <span>{featured.price}</span>
                </div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors">
                  Inspect Dossier <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </motion.article>

          {/* 3 Secondary Bento Cards */}
          {secondary.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, delay: idx * 0.08, ease: LUXURY_EASE }}
              onClick={() => setSelectedExp(exp)}
              className="lg:col-span-4 group flex flex-col justify-between bg-white border border-black/10 hover:border-[#C4A47C] transition-colors duration-500 overflow-hidden shadow-sm cursor-pointer rounded-[3px]"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-[#132229]/85 backdrop-blur-sm text-[#C4A47C] text-[9px] uppercase tracking-[0.22em] font-semibold px-2.5 py-1 rounded-[2px]">
                    {exp.continent}
                  </span>
                  <span className="absolute bottom-3 right-4 font-mono text-[10px] tracking-widest text-white/80">
                    {exp.number}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8C827A] mb-2">
                    {exp.duration} · {exp.guests}
                  </p>
                  <h3 className="font-serif-editorial text-2xl font-normal text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors leading-snug">
                    {exp.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#5C5751] font-light leading-relaxed line-clamp-3">
                    {exp.synopsis}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-black/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#5C5751]">{exp.price}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors">
                  Preview →
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Quick Expedition Dossier Preview Modal */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedExp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#FAF8F5] text-[#1C1B18] rounded-[3px] overflow-hidden shadow-2xl border border-[#C4A47C]/40"
            >
              <div className="relative h-56 sm:h-64 bg-neutral-900">
                <img
                  src={selectedExp.image}
                  alt={selectedExp.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedExp(null)}
                  aria-label="Close expedition preview"
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
                >
                  ✕
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C4A47C]">
                    {selectedExp.continent} · {selectedExp.duration}
                  </span>
                  <h3 className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-normal">
                    {selectedExp.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-[#5C5751] font-light">
                  {selectedExp.synopsis}
                </p>

                <div className="mt-6 border-t border-black/10 pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8C4A32] mb-3">
                    Curated Access Highlights
                  </p>
                  <ul className="space-y-2">
                    {selectedExp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1C1B18]">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C4A47C] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
                  <div className="text-xs font-mono text-[#5C5751]">
                    {selectedExp.guests} · {selectedExp.price}
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      to={selectedExp.href}
                      onClick={() => setSelectedExp(null)}
                      className="border border-black/20 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1C1B18] hover:border-[#1C1B18] transition-colors"
                    >
                      Explore Region
                    </Link>
                    <Link
                      to="/book"
                      onClick={() => setSelectedExp(null)}
                      className="bg-[#132229] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white hover:bg-[#C4A47C] hover:text-[#132229] transition-colors"
                    >
                      Inquire Now →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeritageExpeditionsSection;
