import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { EditorialReveal, LUXURY_EASE } from "../../common/EditorialMotion";

interface ProcessStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageCaption: string;
  location: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "consultation",
    number: "01",
    title: "The Discovery Dialogue",
    subtitle: "Initial consultation & cultural alignment",
    description:
      "Our approach begins with a direct, in-depth conversation. Speaking by phone or in person allows us to explore your personal travel ambitions, historical passions, preferred pace, and the specific cultural sanctuaries you wish to unlock.",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1000&auto=format&fit=crop",
    imageCaption: "Expedition cartography & bespoke route planning",
    location: "Curation Studio",
  },
  {
    id: "curation",
    number: "02",
    title: "Curatorial Crafting",
    subtitle: "Route precision & heritage stays",
    description:
      "Once your vision is defined, we shape the route—matching seasonal timing, regional connections, and heritage lodges or estates to your pace.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop",
    imageCaption: "Sunrise view at sanctuary grounds",
    location: "Angkor & Kyoto Reserves",
  },
  {
    id: "journey",
    number: "03",
    title: "Seamless Guardianship",
    subtitle: "End-to-end trip planning notes",
    description:
      "From regional transfers to heritage stays, every itinerary outline is organized clearly for review before any arrangements are confirmed.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop",
    imageCaption: "Field guide and sunset campfire in the wilderness",
    location: "Great Rift & Serengeti",
  },
];

const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];

  return (
    <section id="our-approach" className="relative bg-[#FAF8F5] text-[#1C1B18] py-24 sm:py-32 overflow-hidden border-t border-black/10">
      {/* Continuing Gold Line Motif from previous sections */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1.5px] h-12 bg-[#C4A47C]/40" />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        
        {/* Section Header */}
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-black/10">
          <div className="max-w-2xl">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#C4A47C] font-sans-clean font-medium mb-4">
              Our Process
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#1C1B18] leading-[1.08]">
              The art of{" "}
              <span className="italic font-normal text-[#B3936B]">bespoke</span>{" "}
              heritage travel.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5C5751] font-sans-clean font-light">
            Once your journey begins, our specialists remain quietly on hand to ensure every detail proceeds exactly as envisioned — connecting you directly with the custodians of our shared world heritage.
          </p>
        </EditorialReveal>

        {/* Main Content Grid: Accordion (Left) + Companion Photo (Right) */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive 3-Step Accordion */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {PROCESS_STEPS.map((step, idx) => {
              const isOpen = idx === activeStep;
              return (
                <div
                  key={step.id}
                  className={`border transition-all duration-300 rounded-[2px] ${
                    isOpen
                      ? "border-[#C4A47C] bg-white shadow-sm"
                      : "border-black/10 bg-white/40 hover:border-black/25 hover:bg-white"
                  }`}
                >
                  {/* Step Header Button */}
                  <button
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between p-6 sm:p-7 text-left cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-5 sm:gap-6">
                      <span
                        className={`font-serif-editorial text-2xl sm:text-3xl font-normal transition-colors ${
                          isOpen ? "text-[#C4A47C]" : "text-black/40"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-sans-clean text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-[#1C1B18]">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#8C827A] font-sans-clean font-light tracking-wide">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Chevron Indicator */}
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-300 ${
                        isOpen
                          ? "border-[#C4A47C] text-[#C4A47C] rotate-180 bg-[#C4A47C]/10"
                          : "border-black/15 text-black/40"
                      }`}
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {/* Expandable Body Text */}
                  <div
                    className={`grid transition-all duration-500 ease-out px-6 sm:px-7 ${
                      isOpen ? "grid-rows-[1fr] pb-7 pt-0 opacity-100" : "grid-rows-[0fr] pb-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden border-t border-black/5 pt-4">
                      <p className="text-sm leading-relaxed text-[#5C5751] font-sans-clean font-light">
                        {step.description}
                      </p>

                      <div className="mt-5 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
                        <span className="text-[11px] tracking-[0.2em] uppercase font-sans-clean font-semibold text-[#1C1B18]">
                          ELARA Concept Itinerary
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Bottom Consultation CTA */}
            <div className="pt-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-3 bg-[#132229] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#C4A47C] hover:text-[#132229] shadow-md"
              >
                <span>Plan Your Journey</span>
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <p className="text-xs text-[#8C827A] font-sans-clean font-light">
                Tailor-made itineraries created without obligation.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Companion Photograph (Fitzroy / Nelson Style) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Decorative Gold Frame */}
              <div className="absolute -inset-3 border border-[#C4A47C]/40 -z-10 translate-x-2.5 translate-y-2.5 pointer-events-none" />

              {/* Dynamic Photo Container */}
              <figure className="relative aspect-[4/5] overflow-hidden bg-neutral-900 shadow-2xl rounded-[2px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: LUXURY_EASE }}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </AnimatePresence>

                {/* Subtle gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

                {/* Top Step Number Badge */}
                <div className="absolute top-5 left-5 z-10">
                  <span className="bg-black/50 backdrop-blur-md px-3 py-1 text-[10px] tracking-[0.25em] uppercase text-[#C4A47C] border border-white/10 font-sans-clean">
                    Phase {current.number}
                  </span>
                </div>

                {/* Floating Bottom Caption */}
                <div className="absolute bottom-4 left-4 right-4 z-10 bg-black/60 backdrop-blur-md px-4 py-3 border border-white/10 text-white flex flex-col gap-0.5">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#C4A47C] font-sans-clean font-medium">
                    <span>{current.location}</span>
                    <span>Step {current.number} of 03</span>
                  </div>
                  <p className="text-xs font-sans-clean font-light text-white/90 truncate mt-0.5">
                    {current.imageCaption}
                  </p>
                </div>
              </figure>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
