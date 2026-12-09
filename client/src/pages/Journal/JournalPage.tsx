import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FIELD_DISPATCHES } from "../../data/fieldNotesData";
import type { FieldDispatch } from "../../data/fieldNotesData";
import { ArchivalDispatchModal } from "../../components/common/ArchivalDispatchModal";
import { EditorialReveal, LUXURY_EASE } from "../../components/common/EditorialMotion";

const JournalPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeDispatch, setActiveDispatch] = useState<FieldDispatch | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(FIELD_DISPATCHES.map((d) => d.category)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return FIELD_DISPATCHES;
    return FIELD_DISPATCHES.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean">
      {/* Editorial Magazine Header */}
      <section className="relative overflow-hidden bg-[#0C171A] text-white px-6 pb-20 pt-36 md:px-10 md:pt-44">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_80%_20%,#C4A47C_0,transparent_30%)] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C4A47C]">
              The Archival Journal · Volume I
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            className="max-w-4xl font-serif-editorial text-5xl font-normal leading-[0.98] tracking-tight sm:text-7xl"
          >
            Dispatches from{" "}
            <span className="italic text-[#C4A47C]">living kingdoms.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: LUXURY_EASE }}
            className="mt-7 max-w-2xl text-base font-light leading-relaxed text-white/75 md:text-lg"
          >
            Sample long-form cultural essays, architectural notes, and field
            glossaries exploring living heritage across Volume I.
          </motion.p>
        </div>
      </section>

      {/* Category Filter Strip */}
      <section className="sticky top-[68px] z-30 border-y border-black/10 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 md:px-10 flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "border border-black/10 text-[#5C5751] hover:border-[#C4A47C] hover:text-[#1C1B18]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="journalCategoryPill"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full bg-[#132229] -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Journal Content */}
      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="mx-auto max-w-7xl space-y-16">
          {/* Featured Lead Essay */}
          {lead && (
            <EditorialReveal>
              <article
                onClick={() => setActiveDispatch(lead)}
                className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-black/10 hover:border-[#C4A47C] rounded-[3px] overflow-hidden shadow-sm cursor-pointer transition-colors duration-300"
              >
                <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-neutral-900">
                  <img
                    src={lead.image}
                    alt={lead.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 bg-[#132229]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C4A47C] rounded-[2px]">
                    Lead Essay · {lead.romanNumeral}
                  </span>
                </div>

                <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C827A] mb-3">
                      <span className="text-[#8C4A32] font-semibold">{lead.category}</span>
                      <span>{lead.readTime}</span>
                    </div>
                    <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal leading-tight text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors">
                      {lead.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#5C5751] font-light">
                      {lead.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-black/10 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#1C1B18]">{lead.author.name}</p>
                      <p className="text-[11px] text-[#8C827A]">{lead.author.role}</p>
                    </div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#8C4A32]">
                      Read Essay →
                    </span>
                  </div>
                </div>
              </article>
            </EditorialReveal>
          )}

          {/* Secondary Essays Grid (2-column balanced layout) */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {rest.map((story, idx) => (
                <motion.article
                  key={story.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: LUXURY_EASE }}
                  onClick={() => setActiveDispatch(story)}
                  className="group flex flex-col justify-between bg-white border border-black/10 hover:border-[#C4A47C] rounded-[3px] overflow-hidden shadow-xs cursor-pointer transition-colors"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                      <img
                        src={story.image}
                        alt={story.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 bg-black/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-[#C4A47C] rounded-[2px]">
                        {story.romanNumeral}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C827A] mb-2">
                        <span className="text-[#8C4A32] font-semibold">{story.category}</span>
                        <span>{story.readTime}</span>
                      </div>
                      <h3 className="font-serif-editorial text-2xl font-normal leading-snug text-[#1C1B18] group-hover:text-[#8C4A32] transition-colors">
                        {story.title}
                      </h3>
                      <p className="mt-3 text-sm font-light leading-relaxed text-[#5C5751] line-clamp-3">
                        {story.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-black/10 flex items-center justify-between">
                    <Link
                      to={`/destination/${story.destinationId}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C827A] hover:text-[#1C1B18]"
                    >
                      Visit Chapter
                    </Link>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#8C4A32]">
                      Read →
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeDispatch && (
        <ArchivalDispatchModal
          dispatch={activeDispatch}
          onClose={() => setActiveDispatch(null)}
        />
      )}
    </div>
  );
};

export default JournalPage;
