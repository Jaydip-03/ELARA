import React from "react";
import { Link } from "react-router-dom";
import { ArchivalImageReveal, EditorialReveal } from "../../common/EditorialMotion";

const EditorialSection: React.FC = () => {
  return (
    <section className="relative bg-[#F7EFE6] text-[#33221C] py-24 sm:py-32 overflow-hidden">
      {/* Subtle paper grain texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#33221C_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Editorial Copy */}
          <EditorialReveal className="lg:col-span-6 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#9E4528]" />
              <span className="text-[11px] font-sans-clean font-semibold tracking-[0.22em] uppercase text-[#9E4528]">
                Travel Made Personal
              </span>
            </div>

            {/* Main Serif Headline */}
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.65rem] font-normal leading-[1.1] text-[#331E18] mb-8">
              What is a cultural<br className="hidden sm:inline" /> adventure?
            </h2>

            {/* Paragraph 1 */}
            <p className="text-[15px] sm:text-base leading-relaxed text-[#59443C] font-sans-clean font-light mb-7 max-w-xl">
              Cultural adventure is a style of travel built around deeper experiences — the kind
              that connect you to the people, traditions and everyday life of a place. It&apos;s about
              understanding a culture from the inside out — and doing it in a way that reflects
              your pace, your interests, and what you want from your holiday.
            </p>

            {/* Subhead & Paragraph 2 */}
            <div className="mb-9 max-w-xl">
              <h3 className="text-sm font-sans-clean font-semibold text-[#331E18] mb-2 tracking-wide">
                Our cultural adventure formula
              </h3>
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#68534A] font-sans-clean font-light">
                No two cultural adventures are the same. That&apos;s the point. But there&apos;s a simple formula
                we use to shape every trip — one that helps you go beneath the surface of a destination.
              </p>
            </div>

            {/* Read More Button */}
            <div>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-[#DC6744] hover:bg-[#C95533] text-white text-sm font-sans-clean font-medium tracking-wide transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer rounded-[4px]"
              >
                Read more
              </Link>
            </div>
          </EditorialReveal>

          {/* Right Column: Handcrafted Collage Graphic */}
          <ArchivalImageReveal className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[490px] h-[480px] sm:h-[520px] flex items-center justify-center">
              
              {/* Layer 1: Angled Striped Geometric Plane */}
              <div 
                className="absolute top-6 left-6 sm:left-12 w-[240px] sm:w-[270px] h-[340px] sm:h-[370px] rounded-lg -rotate-12 overflow-hidden shadow-sm pointer-events-none"
                style={{
                  backgroundColor: "#E28B84",
                  backgroundImage: "repeating-linear-gradient(-45deg, rgba(51,34,28,0.2) 0, rgba(51,34,28,0.2) 3px, transparent 3px, transparent 18px)",
                }}
              />

              {/* Layer 2: Authentic Cultural Heritage Journey Photo */}
              <div className="absolute top-12 left-10 sm:left-16 z-10 w-[210px] sm:w-[245px] h-[300px] sm:h-[340px] overflow-hidden rounded-md shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=900&auto=format&fit=crop"
                  alt="Traveler standing in contemplation under monumental carved red sandstone gateway at sunrise"
                  className="w-full h-full object-cover object-center filter saturate-[1.05] contrast-[1.03]"
                  loading="lazy"
                />
                {/* Subtle soft vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Layer 3: Terracotta Ancient Cut Vessel with Handcrafted Stork/Heron */}
              <div className="absolute bottom-2 right-0 sm:right-6 z-20 w-[210px] sm:w-[240px] h-[320px] sm:h-[360px] drop-shadow-xl pointer-events-none">
                <svg
                  viewBox="0 0 200 280"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                >
                  <defs>
                    <linearGradient id="terracottaPotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EA7F5D" />
                      <stop offset="100%" stopColor="#CE6240" />
                    </linearGradient>
                    {/* Organic pot texture */}
                    <pattern id="clayTexture" width="6" height="6" patternUnits="userSpaceOnUse">
                      <circle cx="1.5" cy="1.5" r="0.6" fill="rgba(51,34,28,0.06)" />
                    </pattern>
                  </defs>

                  {/* Asymmetric Faceted Modern/Ancient Vase */}
                  <path
                    d="M 50,15 
                       L 150,15 
                       L 175,90 
                       C 185,150 178,215 155,255 
                       C 135,275 95,278 65,260 
                       C 32,230 20,165 26,105 
                       Z"
                    fill="url(#terracottaPotGrad)"
                  />
                  <path
                    d="M 50,15 
                       L 150,15 
                       L 175,90 
                       C 185,150 178,215 155,255 
                       C 135,275 95,278 65,260 
                       C 32,230 20,165 26,105 
                       Z"
                    fill="url(#clayTexture)"
                  />

                  {/* Hand-Drawn Crane / Heron Art (Matching InsideAsia artwork) */}
                  {/* Beak & Head */}
                  <path
                    d="M 82,108 L 138,132"
                    stroke="#261713"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 138,132 L 130,138 L 102,130"
                    stroke="#261713"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Eye dot */}
                  <circle cx="102" cy="126" r="2.2" fill="#261713" />

                  {/* Long Curving Neck */}
                  <path
                    d="M 98,132 C 92,142 90,154 94,166 C 98,176 106,186 110,198"
                    stroke="#261713"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Plump Folk-Art Bird Body */}
                  <path
                    d="M 110,198 
                       C 122,204 136,216 138,232 
                       C 139,246 128,256 114,256 
                       C 98,256 88,244 86,230 
                       C 84,216 95,204 110,198 Z"
                    stroke="#261713"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                    fill="none"
                  />

                  {/* Subtle Wing Strokes */}
                  <path
                    d="M 112,212 C 120,220 124,232 122,244
                       M 102,218 C 108,226 112,236 110,248"
                    stroke="#261713"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  {/* Thin Stilt Legs */}
                  <path
                    d="M 104,256 L 104,276
                       M 114,256 L 115,274"
                    stroke="#261713"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* Small decorative leaf accent on pot */}
                  <path
                    d="M 52,176 C 44,166 48,154 58,150 C 62,160 58,172 52,176 Z"
                    fill="#261713"
                    opacity="0.8"
                  />
                  <path
                    d="M 48,190 C 40,182 43,172 52,170 C 56,178 53,188 48,190 Z"
                    fill="#261713"
                    opacity="0.75"
                  />
                </svg>
              </div>

            </div>
          </ArchivalImageReveal>

        </div>
      </div>
    </section>
  );
};

export default EditorialSection;
