import React, { useEffect } from "react";

export interface LightboxImage {
  url: string;
  caption: string;
  subheading?: string;
}

interface ArchivalLightboxProps {
  images: LightboxImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  destinationName: string;
}

export const ArchivalLightbox: React.FC<ArchivalLightboxProps> = ({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
  destinationName,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((currentIndex + 1) % images.length);
      if (e.key === "ArrowLeft") onNavigate((currentIndex - 1 + images.length) % images.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    // Prevent body scroll when open
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || images.length === 0) return null;

  const currentImg = images[currentIndex] || images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-8 animate-fadeIn select-none"
    >
      {/* ── Top Bar ── */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#E06D44]" />
          <div>
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#C4A47C] uppercase block">
              ARCHIVAL VISUAL REPERTORY · {destinationName}
            </span>
            <span className="text-xs font-serif-editorial text-white/80">
              Frame 0{currentIndex + 1} of 0{images.length}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 transition-colors text-xs font-mono uppercase tracking-widest cursor-pointer"
        >
          <span>Close</span>
          <span className="text-white/40 text-[10px]">[ESC]</span>
          <span className="text-sm font-light">✕</span>
        </button>
      </div>

      {/* ── Center Stage: Main Image & Chevrons ── */}
      <div className="relative flex-1 flex items-center justify-center my-4 max-w-7xl w-full mx-auto">
        {/* Previous Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + images.length) % images.length)}
            aria-label="Previous frame"
            className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white/80 hover:text-white border border-white/20 transition-all cursor-pointer backdrop-blur-xs group"
          >
            <span className="text-xl leading-none inline-block transform group-hover:-translate-x-0.5 transition-transform">
              ←
            </span>
          </button>
        )}

        {/* Display Image Container */}
        <div className="relative max-h-[68vh] max-w-[90vw] flex items-center justify-center overflow-hidden rounded-[2px] shadow-2xl border border-white/10 bg-black/40">
          <img
            key={currentImg.url}
            src={currentImg.url}
            alt={currentImg.caption}
            className="max-h-[68vh] w-auto max-w-full object-contain transition-opacity duration-300 animate-fadeIn"
          />
        </div>

        {/* Next Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % images.length)}
            aria-label="Next frame"
            className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white/80 hover:text-white border border-white/20 transition-all cursor-pointer backdrop-blur-xs group"
          >
            <span className="text-xl leading-none inline-block transform group-hover:translate-x-0.5 transition-transform">
              →
            </span>
          </button>
        )}
      </div>

      {/* ── Bottom Bar: Caption, Historical Note & Filmstrip ── */}
      <div className="max-w-7xl w-full mx-auto border-t border-white/10 pt-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Caption */}
        <div className="text-center md:text-left max-w-2xl">
          <p className="font-serif-editorial text-sm sm:text-base text-white/95 leading-snug">
            {currentImg.caption}
          </p>
          <span className="text-[10px] font-mono tracking-widest text-[#C4A47C] uppercase block mt-1">
            VERIFIED SOVEREIGN MONUMENT ARCHIVE · ELARA HERITAGE
          </span>
        </div>

        {/* Filmstrip thumbnails */}
        {images.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onNavigate(idx)}
                className={`relative w-14 h-10 rounded-[2px] overflow-hidden border transition-all cursor-pointer flex-shrink-0 ${
                  idx === currentIndex
                    ? "border-[#C4A47C] scale-105 shadow-md ring-1 ring-[#C4A47C]"
                    : "border-white/20 opacity-50 hover:opacity-100"
                }`}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArchivalLightbox;
