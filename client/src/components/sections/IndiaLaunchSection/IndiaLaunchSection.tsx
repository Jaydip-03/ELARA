import { Link } from "react-router-dom";
import { ArchivalImageReveal, EditorialReveal } from "../../common/EditorialMotion";

const INDIA_CHAPTERS = [
  { id: "maratha-citadels", label: "01 · Maratha Citadels" },
  { id: "rajasthan-grandeur", label: "02 · Rajasthan Palaces" },
  { id: "kerala-backwaters", label: "03 · Kerala Backwaters" },
  { id: "sacred-ganges", label: "04 · Sacred Ganges" },
  { id: "ladakh-himalayas", label: "05 · Ladakh Monasteries" },
];

const IndiaLaunchSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#132229] py-24 text-[#F7F1E8] sm:py-32">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_15%_20%,#C4A47C_0,transparent_28%),radial-gradient(circle_at_90%_80%,#8E4D32_0,transparent_30%)] pointer-events-none" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <EditorialReveal className="lg:col-span-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#C4A47C]">
            ELARA&apos;s first complete collection
          </p>
          <h2 className="mt-5 font-serif-editorial text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            India, read slowly.<span className="block italic text-[#D9C3A2]">Lived deeply.</span>
          </h2>
          <p className="mt-7 max-w-xl text-base font-light leading-relaxed text-[#F7F1E8]/75 sm:text-lg">
            ELARA begins with India: an evolving atlas of palaces, sacred rivers, Deccan fortresses, Himalayan monasteries, and the people who keep their histories alive.
          </p>

          <div className="mt-9 grid max-w-xl grid-cols-3 border-y border-white/15 py-6">
            {[["05", "curated routes"], ["05", "destination chapters"], ["01", "complete country"]].map(([value, label]) => (
              <div key={label} className="border-r border-white/15 px-4 first:pl-0 last:border-r-0">
                <p className="font-serif-editorial text-3xl text-[#D9C3A2]">{value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/55">{label}</p>
              </div>
            ))}
          </div>

          {/* Direct 1-Click Chapter Jump Pills */}
          <div className="mt-7">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
              Jump to Chapter
            </p>
            <div className="flex flex-wrap gap-2">
              {INDIA_CHAPTERS.map((chapter) => (
                <Link
                  key={chapter.id}
                  to={`/destination/${chapter.id}`}
                  className="rounded-[2px] border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8DCC9] transition-all duration-300 hover:border-[#C4A47C] hover:bg-[#C4A47C] hover:text-[#132229]"
                >
                  {chapter.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/country/india"
              className="inline-flex items-center gap-3 bg-[#C4A47C] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#132229] transition-colors hover:bg-[#F7F1E8]"
            >
              Explore India Atlas <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/book"
              className="inline-flex items-center gap-3 border border-white/30 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:border-[#C4A47C] hover:text-[#D9C3A2]"
            >
              Plan an India journey <span aria-hidden="true">→</span>
            </Link>
          </div>
        </EditorialReveal>

        <ArchivalImageReveal className="relative lg:col-span-6">
          <figure className="relative">
            <div className="absolute -left-4 -top-4 hidden h-full w-full border border-[#C4A47C]/45 sm:block" />
            <div className="relative aspect-[5/4] overflow-hidden bg-[#0B1519]">
              <img
                src="/images/destinations/rajasthan_landmark_amber.jpg"
                alt="Amber Fort sandstone ramparts and courtyard in Rajasthan, India"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#132229]/85 via-transparent to-transparent" />
              <figcaption className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#D9C3A2]">The India Atlas</p>
                  <p className="mt-1 font-serif-editorial text-2xl text-white">An opening chapter in living heritage.</p>
                </div>
                <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/75 sm:block">Volume I</span>
              </figcaption>
            </div>
          </figure>
        </ArchivalImageReveal>
      </div>
    </section>
  );
};

export default IndiaLaunchSection;
