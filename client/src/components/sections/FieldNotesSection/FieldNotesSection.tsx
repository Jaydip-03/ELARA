import React, { useState } from "react";
import { motion } from "motion/react";
import { FIELD_DISPATCHES } from "../../../data/fieldNotesData";
import type { FieldDispatch } from "../../../data/fieldNotesData";
import { ArchivalDispatchModal } from "../../common/ArchivalDispatchModal";
import { EditorialReveal, LUXURY_EASE } from "../../common/EditorialMotion";

const FieldNotesSection: React.FC = () => {
  const [activeDispatch, setActiveDispatch] = useState<FieldDispatch | null>(null);

  const featured = FIELD_DISPATCHES[0];
  const secondary = FIELD_DISPATCHES.slice(1);

  return (
    <section id="field-notes" className="relative bg-[#0C171A] text-white py-24 sm:py-32 overflow-hidden">
      {/* Subtle topographic contour background pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#C4A47C_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        
        {/* Section Header */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#C4A47C] font-mono font-semibold">
                FIELD NOTES · INDIA & BEYOND
              </span>
            </div>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight text-white leading-[1.1]">
              Dispatches from{" "}
              <span className="italic font-normal text-[#C4A47C]">living kingdoms.</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 lg:justify-end">
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-white/60 font-sans-clean font-light">
              Sample cultural dispatches from the places and traditions shaping
              ELARA&apos;s growing global atlas, beginning with India.
            </p>
          </div>
        </EditorialReveal>

        {/* 2-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Featured Large Dispatch (Left - 7 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            onClick={() => setActiveDispatch(featured)}
            className="group relative lg:col-span-7 flex flex-col justify-between rounded-[3px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#C4A47C]/50 transition-all duration-500 overflow-hidden shadow-xl cursor-pointer"
          >
            {/* Hero Image Container */}
            <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[360px] w-full overflow-hidden bg-black/40">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C171A] via-transparent to-transparent opacity-90" />

              {/* Badges Over Image */}
              <div className="absolute top-5 left-5 flex items-center gap-2">
                <span className="px-3 py-1 bg-[#14120E]/90 backdrop-blur-xs text-[#C4A47C] font-mono text-[9px] uppercase tracking-[0.25em] font-bold rounded-[1px] border border-[#C4A47C]/30">
                  {featured.category}
                </span>
                <span className="px-2.5 py-1 bg-black/60 backdrop-blur-xs text-white/80 font-mono text-[9px] uppercase tracking-wider rounded-[1px]">
                  {featured.romanNumeral}
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 text-[11px] font-mono uppercase tracking-widest text-[#E6D5B8]">
                {featured.location}
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                    {featured.era}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C4A47C]">
                    {featured.readTime}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl sm:text-3xl lg:text-[32px] font-normal text-white leading-snug mb-3 group-hover:text-[#F3ECE1] transition-colors duration-300">
                  {featured.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-white/75 font-sans-clean font-light mb-6 line-clamp-3">
                  {featured.excerpt}
                </p>
              </div>

              {/* Author Footer Row */}
              <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-sans-clean font-medium text-white tracking-wide">
                    {featured.author.name}
                  </p>
                  <p className="text-[11px] font-sans-clean font-light text-[#C4A47C]">
                    {featured.author.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-[0.18em] uppercase text-[#C4A47C] group-hover:text-white transition-colors">
                  <span>Read dispatch</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>
          </motion.article>

          {/* Secondary Stacked Stories (Right - 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            {secondary.map((story, idx) => (
              <motion.article
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.68, delay: idx * 0.08, ease: LUXURY_EASE }}
                onClick={() => setActiveDispatch(story)}
                className="group relative flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 p-4 sm:p-5 rounded-[2px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#C4A47C]/40 transition-all duration-300 shadow-md cursor-pointer flex-1"
              >
                {/* Thumbnail Image */}
                <div className="relative w-full sm:w-32 lg:w-28 xl:w-32 h-40 sm:h-28 lg:h-24 xl:h-28 shrink-0 overflow-hidden rounded-[2px] bg-black/40">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/75 backdrop-blur-xs text-[#C4A47C] font-mono text-[8px] uppercase tracking-widest font-bold rounded-[1px]">
                    {story.romanNumeral}
                  </div>
                </div>

                {/* Card Copy */}
                <div className="flex flex-col justify-between flex-1 py-0.5">
                  <div>
                    {/* Category & Read Time */}
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[9px] tracking-[0.22em] uppercase font-mono font-semibold text-[#C4A47C]">
                        {story.category}
                      </span>
                      <span className="text-[9px] tracking-[0.15em] uppercase font-mono text-white/50">
                        {story.readTime}
                      </span>
                    </div>

                    <h4 className="font-serif-editorial text-lg sm:text-xl font-normal leading-snug text-white group-hover:text-[#C4A47C] transition-colors duration-300 mb-2 line-clamp-2">
                      {story.title}
                    </h4>

                    <p className="text-xs leading-relaxed text-white/60 font-sans-clean font-light line-clamp-2 mb-3">
                      {story.excerpt}
                    </p>
                  </div>

                  {/* Author / Read More */}
                  <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
                    <span className="text-[11px] font-sans-clean font-light text-white/70">
                      By {story.author.name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold tracking-[0.16em] uppercase text-[#C4A47C] group-hover:text-white transition-colors">
                      <span>Read →</span>
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </div>

      {/* Interactive Modal Reader */}
      {activeDispatch && (
        <ArchivalDispatchModal
          dispatch={activeDispatch}
          onClose={() => setActiveDispatch(null)}
        />
      )}
    </section>
  );
};

export default FieldNotesSection;
