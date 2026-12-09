import { Link } from "react-router-dom";
import { motion } from "motion/react";
import type { Destination } from "../../types/destination";
import { ALL_DESTINATIONS } from "../../data/destinations";
import { CONTINENTS_DATA } from "../../data/continentData";
import { LUXURY_EASE } from "../common/EditorialMotion";

interface DestinationCardProps {
  destination: Destination;
  index?: number;
}

const resolvePreviewTarget = (countryName: string): { continentId: string; countryId: string } | null => {
  const normalized = countryName.trim().toLowerCase();
  for (const cont of Object.values(CONTINENTS_DATA)) {
    const match = cont.countries.find(
      (c) => c.id.toLowerCase() === normalized || c.name.toLowerCase() === normalized
    );
    if (match) {
      return { continentId: cont.id, countryId: match.id };
    }
  }
  return null;
};

const DestinationCard = ({ destination, index = 0 }: DestinationCardProps) => {
  const hasLocalChapter = Boolean(ALL_DESTINATIONS[destination.slug]);
  const previewTarget = resolvePreviewTarget(destination.country);
  const isIndiaCollection = hasLocalChapter || previewTarget?.countryId === "india";
  const targetHref = hasLocalChapter
    ? `/destination/${destination.slug}`
    : previewTarget
    ? previewTarget.countryId === "india"
      ? "/country/india"
      : `/continent/${previewTarget.continentId}?country=${previewTarget.countryId}#continent-atlas`
    : "/explore";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay: Math.min(index * 0.06, 0.24), ease: LUXURY_EASE }}
      className="group flex flex-col justify-between w-full min-w-0"
    >
      <Link to={targetHref} className="flex flex-col flex-1">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-[#132229] shadow-sm">
          {destination.heroImage ? (
            <img
              src={destination.heroImage}
              alt={destination.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(circle_at_25%_25%,rgba(196,164,124,0.22),transparent_55%),linear-gradient(135deg,#132229_0%,#0B1519_100%)] flex items-center justify-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#C4A47C]/75">
                {destination.country} · Regional Preview
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />

          {/* Single Restrained Top-Left Badge */}
          <div className="absolute left-4 top-4">
            <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/15 bg-[#132229]/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E8DCC9] backdrop-blur-sm">
              <span className="h-1 w-1 rounded-full bg-[#C4A47C]" />
              {isIndiaCollection ? `${destination.country} · Volume I` : `${destination.country} · Preview`}
            </span>
          </div>

          {/* Bottom Hover Reveal */}
          <div className="absolute bottom-4 right-4 flex items-center justify-end text-white">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-300 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0">
              Discover
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>

        <div className="pt-5 flex flex-col flex-1 justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8C4A32]">
              {destination.heritageType || destination.category}
            </p>

            <h2 className="mt-2 font-serif-editorial text-2xl font-normal tracking-tight text-[#1C1B18] transition-colors duration-300 group-hover:text-[#8C4A32] sm:text-[28px]">
              {destination.name}
            </h2>

            <p className="mt-2.5 line-clamp-2 text-sm font-light leading-relaxed text-[#5C5751]">
              {destination.shortDescription}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3 border-t border-black/10 pt-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C827A]">
            <span className="shrink-0 whitespace-nowrap">{destination.estimatedDuration || "Bespoke Pacing"}</span>
            {destination.bestTimeToVisit && (
              <>
                <span className="text-[#C4A47C] shrink-0">·</span>
                <span className="truncate">{destination.bestTimeToVisit}</span>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default DestinationCard;
