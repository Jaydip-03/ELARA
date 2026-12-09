import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  EditorialReveal,
  LUXURY_EASE,
  StaggerGroup,
  StaggerItem,
} from "../../components/common/EditorialMotion";

const PLANNING_PRINCIPLES = [
  {
    number: "01",
    title: "Global-First Atlas",
    description:
      "ELARA is organized around six world regions and thematic disciplines—from architectural monuments to wilderness landscapes—with India as the first complete country dossier.",
  },
  {
    number: "02",
    title: "Context Before Logistics",
    description:
      "Each destination chapter pairs landmark overviews, seasonal notes, and regional maps so travelers understand a place's history before planning a route.",
  },
  {
    number: "03",
    title: "Inquiry-Led Planning",
    description:
      "Trips are framed as custom itinerary requests rather than fixed group packages, allowing travelers to adjust pacing, stays, and routes.",
  },
];

const SAMPLE_PILLARS = [
  {
    label: "Volume I · Complete Journey",
    title: "India Atlas (5 Chapters)",
    description:
      "Includes regional maps, landmark highlights, seasonal guidance, and a full itinerary inquiry flow across Maratha Citadels, Rajasthan, Kerala, Varanasi, and Ladakh.",
    image: "/images/destinations/maratha_landmark_raigad.jpg",
    href: "/country/india",
  },
  {
    label: "Editorial Reading",
    title: "Sample Field Dispatches",
    description:
      "Long-form cultural essays and glossaries exploring history, architecture, and regional traditions across the featured destinations.",
    image: "/images/destinations/ganges_aarti.jpg",
    href: "/journal",
  },
  {
    label: "Upcoming Editions",
    title: "Global Regional Previews",
    description:
      "Curated previews across Africa, Europe, the Americas, Asia, and the Indian Ocean while full multi-chapter country dossiers are expanded.",
    image: "/images/destinations/ladakh_thiksey.jpg",
    href: "/explore",
  },
];

const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-[#132229] text-[#F7F1E8] px-6 pb-24 pt-36 md:px-10 md:pt-44">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_25%,#C4A47C_0,transparent_35%),radial-gradient(circle_at_85%_80%,#8E4D32_0,transparent_30%)] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C4A47C]">
              About Elara Heritage
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            className="max-w-4xl font-serif-editorial text-5xl font-normal leading-[0.98] tracking-tight text-white sm:text-7xl"
          >
            Travel shaped by{" "}
            <span className="italic text-[#D9C3A2]">place and history.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: LUXURY_EASE }}
            className="mt-8 max-w-2xl text-base font-light leading-relaxed text-[#F7F1E8]/80 md:text-lg"
          >
            ELARA is an editorial cultural-travel concept built around a global
            atlas of historic architecture, landscapes, and living traditions—starting
            with India as its first fully developed country journey.
          </motion.p>
        </div>
      </section>

      {/* Our Approach Split */}
      <section className="py-24 px-6 md:px-10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <EditorialReveal className="lg:col-span-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8C4A32] mb-4">
              The Concept
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal leading-tight text-[#1C1B18]">
              Unhurried discovery.{" "}
              <span className="italic text-[#8C4A32]">Clear planning.</span>
            </h2>
            <p className="mt-6 text-base font-light leading-relaxed text-[#4A453F]">
              Rather than presenting generic checklists, ELARA organizes travel
              around architectural periods, natural landscapes, and regional
              context—helping travelers see how routes connect across a country.
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-[#78726A]">
              Note: Contributor profiles, verified third-party partnerships, and
              live booking operations are not yet published in this edition;
              itineraries and dispatches currently serve as curated showcase content.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] shadow-xl border border-black/10">
              <img
                src="/images/destinations/rajasthan_rambagh.jpg"
                alt="Historic courtyard architecture in Jaipur, India"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E8DCC9]">
                Jaipur, Rajasthan · Featured in Volume I
              </p>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* What's Live in This Edition */}
      <section className="bg-[#F2EFE9] py-24 px-6 md:px-10 border-y border-black/10">
        <div className="mx-auto max-w-7xl">
          <EditorialReveal className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8C4A32] mb-3">
                Current Atlas Scope
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal text-[#1C1B18]">
                Built for{" "}
                <span className="italic text-[#8C4A32]">deep exploration.</span>
              </h2>
            </div>
            <Link
              to="/journal"
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1B18] border-b border-[#C4A47C] pb-1 hover:text-[#8C4A32] transition-colors self-start md:self-auto"
            >
              Read Sample Dispatches →
            </Link>
          </EditorialReveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SAMPLE_PILLARS.map((item) => (
              <StaggerItem
                key={item.title}
                className="bg-white rounded-[3px] border border-black/10 overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C4A32]">
                      {item.label}
                    </p>
                    <h3 className="mt-2 font-serif-editorial text-2xl font-normal text-[#1C1B18]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#5C5751]">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    to={item.href}
                    className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1C1B18] hover:text-[#8C4A32] transition-colors"
                  >
                    Open →
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Planning Principles & CTA */}
      <section className="py-24 px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <EditorialReveal className="mb-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8C4A32] mb-3">
              Design &amp; Curation Approach
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal text-[#1C1B18]">
              How ELARA is{" "}
              <span className="italic text-[#8C4A32]">structured.</span>
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-black/10 pb-14">
            {PLANNING_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="border-t border-black/20 pt-6"
              >
                <span className="font-serif-editorial text-4xl text-[#C4A47C]">
                  {principle.number}
                </span>
                <h3 className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1B18]">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#5C5751]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-[3px] bg-[#132229] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C4A47C]">
                Trip Inquiry
              </p>
              <h3 className="mt-2 font-serif-editorial text-3xl sm:text-4xl font-normal">
                Ready to explore an India itinerary?
              </h3>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/book"
                className="bg-[#C4A47C] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#132229] hover:bg-white transition-colors"
              >
                Open Trip Planner →
              </Link>
              <Link
                to="/explore"
                className="border border-white/25 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:border-[#C4A47C] transition-colors"
              >
                Explore Atlas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
