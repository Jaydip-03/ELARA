import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import type { FieldDispatch } from "../../data/fieldNotesData";

interface ArchivalDispatchModalProps {
  dispatch: FieldDispatch | null;
  onClose: () => void;
}

export const ArchivalDispatchModal: React.FC<ArchivalDispatchModalProps> = ({
  dispatch,
  onClose,
}) => {
  // Lock body scroll while modal is open
  useEffect(() => {
    if (dispatch) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [dispatch, onClose]);

  if (!dispatch) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#FAF8F5] text-[#1C1B18] rounded-[3px] border border-[#C4A47C]/40 shadow-2xl overflow-y-auto flex flex-col selection:bg-[#C4A47C]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#14120E] text-[#FAF8F5] border-b border-white/10 shadow-md">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#E06D44] animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C4A47C] font-semibold">
              ELARA DISPATCH ARCHIVE · {dispatch.romanNumeral}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 hidden sm:inline">
              {dispatch.readTime}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dispatch reader"
              className="text-white/60 hover:text-white text-2xl font-light leading-none p-1 cursor-pointer transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Hero Photographic Header */}
        <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden bg-neutral-900">
          <img
            src={dispatch.image}
            alt={dispatch.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6 sm:bottom-6 sm:left-8 sm:right-8 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 bg-[#C4A47C] text-[#14120E] font-mono text-[9px] uppercase tracking-widest font-bold rounded-[1px]">
                {dispatch.category}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/80">
                {dispatch.coordinates}
              </span>
            </div>
            <p className="text-[11px] font-mono tracking-wider text-[#E6D5B8] uppercase">
              {dispatch.era} · {dispatch.location}
            </p>
          </div>
        </div>

        {/* Editorial Body Canvas */}
        <div className="p-6 sm:p-10 md:p-14 max-w-3xl mx-auto">
          {/* Main Title & Subtitle */}
          <div className="mb-8 pb-8 border-b border-black/10">
            <h2 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl font-normal text-[#1C1B18] leading-[1.12] mb-4">
              {dispatch.title}
            </h2>
            <p className="text-base sm:text-lg text-[#665D53] font-serif-editorial italic leading-relaxed">
              {dispatch.subtitle}
            </p>

            {/* Author Byline Block */}
            <div className="mt-6 pt-5 border-t border-black/5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-sans-clean font-semibold text-[#1C1B18] tracking-wide">
                  By {dispatch.author.name}
                </p>
                <p className="text-[11px] font-sans-clean text-[#8C827A] mt-0.5">
                  {dispatch.author.role} · {dispatch.author.affiliation}
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono uppercase text-[#8C4A32] tracking-wider bg-[#F5EFE6] px-3 py-1 rounded-[2px] border border-black/5">
                <span>🏛️</span>
                <span>Archival Certification</span>
              </div>
            </div>
          </div>

          {/* Opening Paragraph with Drop Cap */}
          <div className="space-y-6 text-[15px] sm:text-[16.5px] leading-relaxed text-[#2B2722] font-sans-clean font-light">
            {dispatch.contentParagraphs.map((para, pIdx) => {
              if (pIdx === 0) {
                return (
                  <p key={pIdx} className="first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left first-letter:text-[#8C4A32] first-letter:font-normal first-letter:leading-none">
                    {para}
                  </p>
                );
              }
              return <p key={pIdx}>{para}</p>;
            })}
          </div>

          {/* Pull Quote Callout */}
          {dispatch.pullQuote && (
            <figure className="my-10 p-6 sm:p-8 bg-[#F6F1E8] border-l-3 border-[#C4A47C] rounded-[2px]">
              <blockquote className="font-serif-editorial text-xl sm:text-2xl text-[#1C1B18] italic leading-snug mb-3">
                &ldquo;{dispatch.pullQuote.quote}&rdquo;
              </blockquote>
              <figcaption className="text-[11px] font-mono uppercase tracking-widest text-[#8C4A32] font-semibold">
                — {dispatch.pullQuote.author}
              </figcaption>
            </figure>
          )}

          {/* Archival Footnotes & Living Lexicon */}
          {dispatch.archivalFootnotes && dispatch.archivalFootnotes.length > 0 && (
            <div className="my-10 p-5 sm:p-6 bg-white border border-black/10 rounded-[2px] shadow-2xs">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8C4A32] font-semibold block mb-3">
                ARCHIVAL LEXICON & FIELD FOOTNOTES
              </span>
              <dl className="divide-y divide-black/5 text-xs">
                {dispatch.archivalFootnotes.map((fn, fIdx) => (
                  <div key={fIdx} className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:gap-4">
                    <dt className="font-mono font-bold text-[#1C1B18] shrink-0 sm:w-36">
                      {fn.term}
                    </dt>
                    <dd className="text-[#5A554E] font-sans-clean font-light mt-0.5 sm:mt-0">
                      {fn.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Conversion Footer Banner */}
          <div className="mt-12 pt-8 border-t border-black/10 bg-[#132229] text-white p-6 sm:p-8 rounded-[3px] shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#C4A47C] font-semibold block mb-1">
                IMMERSIVE FIELD EXPEDITION
              </span>
              <h4 className="font-serif-editorial text-xl sm:text-2xl text-[#FAF8F5] font-normal">
                Experience this chapter firsthand.
              </h4>
              <p className="text-xs text-white/70 font-sans-clean mt-1 font-light max-w-md">
                Explore landmark notes, seasonal timing, and itinerary ideas for this chapter.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <Link
                to={`/book?destination=${dispatch.destinationId}&itinerary=${dispatch.itineraryId}`}
                onClick={onClose}
                className="px-5 py-3 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs font-mono uppercase font-bold tracking-wider rounded-[2px] transition-colors text-center shadow-sm"
              >
                Plan Chapter Route →
              </Link>
              <Link
                to={`/destination/${dispatch.destinationId}`}
                onClick={onClose}
                className="px-4 py-3 border border-white/20 hover:border-white text-xs font-mono uppercase text-white rounded-[2px] transition-colors text-center"
              >
                Chapter Guide
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ArchivalDispatchModal;
