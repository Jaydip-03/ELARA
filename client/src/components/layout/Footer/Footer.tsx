import React, { useState } from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="about-elara"
      className="relative bg-[#070E10] text-[#ECE7DF] overflow-hidden border-t border-white/10"
    >
      {/* Subtle Topographic Texture */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#C4A47C_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

      {/* ─────────────────────────────────────────────────────────────
          01. EDITORIAL INVITATION BAND
      ───────────────────────────────────────────────────────────── */}
      <div className="relative border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
                <span className="text-[10px] tracking-[0.4em] uppercase font-sans-clean font-medium text-[#C4A47C]">
                  Begin The Conversation
                </span>
              </div>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-[54px] font-normal text-white leading-[1.12]">
                The world is full of stories worth travelling for.{" "}
                <span className="italic text-[#C4A47C]">Explore the atlas.</span>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3.5 shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-[#C4A47C] hover:bg-[#F7F1E8] text-[#0E1A1E] font-sans-clean font-semibold text-xs tracking-[0.2em] uppercase transition-colors rounded-[2px]"
                >
                  Plan a Journey →
                </Link>
                <Link
                  to="/country/india"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-white/25 hover:border-[#C4A47C] text-white hover:text-[#C4A47C] font-sans-clean font-medium text-xs tracking-[0.2em] uppercase transition-colors rounded-[2px]"
                >
                  Volume I: India
                </Link>
              </div>
              <p className="text-[11px] font-sans-clean text-white/50 tracking-wider">
                Custom planning inquiries · India Volume I live
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          02. ARCHIVAL JOURNAL DISPATCH STRIP
      ───────────────────────────────────────────────────────────── */}
      <div className="relative border-b border-white/10 py-12 sm:py-14 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-[10px] tracking-[0.32em] uppercase text-[#C4A47C] font-mono block mb-2">
                The Archival Journal
              </span>
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-white mb-1.5">
                Dispatches &amp; Cultural Field Notes
              </h3>
              <p className="text-xs sm:text-sm text-white/60 font-sans-clean font-light leading-relaxed">
                Architectural essays, seasonal notes, and regional stories from across ELARA&apos;s living heritage atlas.
              </p>
            </div>

            <div className="w-full lg:max-w-md">
              {subscribed ? (
                <div className="flex items-center gap-3 px-5 py-3.5 rounded-[2px] bg-[#C4A47C]/15 border border-[#C4A47C]/40 text-[#E8DCC9]">
                  <svg className="w-4 h-4 text-[#C4A47C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-xs font-sans-clean tracking-wide">
                    Noted locally for <strong className="text-white">{email}</strong> — browse all essays in the{" "}
                    <Link to="/journal" className="underline text-[#C4A47C] hover:text-white">
                      Journal
                    </Link>
                    .
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="footer-journal-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-journal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 bg-white/5 border border-white/15 focus:border-[#C4A47C] text-sm text-white placeholder-white/40 font-sans-clean outline-none transition-colors rounded-[2px]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-white/10 hover:bg-[#C4A47C] hover:text-[#0E1A1E] text-white border border-white/20 hover:border-[#C4A47C] text-xs font-sans-clean font-medium tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer whitespace-nowrap rounded-[2px]"
                  >
                    Subscribe →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          03. COMPLETE 5-GROUP NAVIGATION MATRIX
      ───────────────────────────────────────────────────────────── */}
      <div className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Group 1: Brand Anchor (4 cols) */}
            <div className="sm:col-span-2 lg:col-span-4 flex flex-col justify-between lg:pr-6">
              <div>
                <Link to="/" className="inline-block mb-5">
                  <span className="font-serif-editorial text-2xl tracking-[0.22em] text-white font-light">
                    ELARA <span className="text-[#C4A47C]">·</span> HERITAGE
                  </span>
                  <span className="block text-[9px] tracking-[0.42em] uppercase text-white/50 font-sans-clean mt-1">
                    Global Cultural Travel Atlas
                  </span>
                </Link>

                <p className="text-xs sm:text-[13px] text-white/60 font-sans-clean font-light leading-relaxed mb-6 max-w-sm">
                  Curated journeys into the world&apos;s historical sanctuaries, sacred architecture, and enduring cultural landscapes—beginning with Volume I in India.
                </p>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-4">
                <div className="space-y-2 text-xs text-white/60 font-sans-clean font-light">
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#C4A47C] font-semibold">
                    Correspondence
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href="mailto:concierge@elara-heritage.com"
                      className="inline-flex items-center gap-2 text-white/80 hover:text-[#C4A47C] transition-colors"
                    >
                      <svg className="w-3.5 h-3.5 text-[#C4A47C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                      <span>concierge@elara-heritage.com</span>
                    </a>
                    <a
                      href="tel:+918080764172"
                      className="inline-flex items-center gap-2 text-white/80 hover:text-[#C4A47C] transition-colors"
                    >
                      <svg className="w-3.5 h-3.5 text-[#C4A47C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                      <span>+91 8080764172</span>
                    </a>
                  </div>
                </div>

                {/* Social Icons & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2.5" aria-label="Social links">
                    <a
                      href="https://www.instagram.com/jayyy__03___/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#C4A47C] hover:text-[#C4A47C] text-white/70 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    </a>
                    <a
                      href="https://www.youtube.com/@jayvlogz7"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#C4A47C] hover:text-[#C4A47C] text-white/70 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                        <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 9.5l4.5 2.5-4.5 2.5V9.5z" fill="currentColor" stroke="none" />
                      </svg>
                    </a>
                    <a
                      href="https://x.com/Desale_Jay27"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X"
                      className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#C4A47C] hover:text-[#C4A47C] text-white/70 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={scrollToTop}
                    className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/50 hover:text-[#C4A47C] transition-colors cursor-pointer"
                  >
                    Back to top ↑
                  </button>
                </div>
              </div>
            </div>

            {/* Group 2: World Regions (2 cols) */}
            <div className="lg:col-span-2">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4A47C] font-sans-clean font-semibold mb-5">
                World Regions
              </p>
              <ul className="space-y-3 text-xs font-sans-clean font-light text-white/70">
                <li>
                  <Link to="/continent/asia" className="hover:text-[#C4A47C] transition-colors">
                    01 · Asia
                  </Link>
                </li>
                <li>
                  <Link to="/continent/africa" className="hover:text-[#C4A47C] transition-colors">
                    02 · Africa
                  </Link>
                </li>
                <li>
                  <Link to="/continent/europe" className="hover:text-[#C4A47C] transition-colors">
                    03 · Europe &amp; Med
                  </Link>
                </li>
                <li>
                  <Link to="/continent/americas" className="hover:text-[#C4A47C] transition-colors">
                    04 · The Americas
                  </Link>
                </li>
                <li>
                  <Link to="/continent/middleeast" className="hover:text-[#C4A47C] transition-colors">
                    05 · Middle East
                  </Link>
                </li>
                <li>
                  <Link to="/continent/indianocean" className="hover:text-[#C4A47C] transition-colors">
                    06 · Indian Ocean
                  </Link>
                </li>
              </ul>
            </div>

            {/* Group 3: Volume I · India Chapters (2 cols) */}
            <div className="lg:col-span-2">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4A47C] font-sans-clean font-semibold mb-5">
                Volume I · India
              </p>
              <ul className="space-y-3 text-xs font-sans-clean font-light text-white/70">
                <li>
                  <Link to="/country/india" className="text-white font-medium hover:text-[#C4A47C] transition-colors">
                    India Overview
                  </Link>
                </li>
                <li>
                  <Link to="/destination/maratha-citadels" className="hover:text-[#C4A47C] transition-colors">
                    Maratha Citadels
                  </Link>
                </li>
                <li>
                  <Link to="/destination/rajasthan-grandeur" className="hover:text-[#C4A47C] transition-colors">
                    Rajasthan Palaces
                  </Link>
                </li>
                <li>
                  <Link to="/destination/kerala-backwaters" className="hover:text-[#C4A47C] transition-colors">
                    Kerala Backwaters
                  </Link>
                </li>
                <li>
                  <Link to="/destination/sacred-ganges" className="hover:text-[#C4A47C] transition-colors">
                    Sacred Ganges
                  </Link>
                </li>
                <li>
                  <Link to="/destination/ladakh-himalayas" className="hover:text-[#C4A47C] transition-colors">
                    Ladakh Himalayas
                  </Link>
                </li>
              </ul>
            </div>

            {/* Group 4: Discovery by Theme & Season (2 cols) */}
            <div className="lg:col-span-2">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4A47C] font-sans-clean font-semibold mb-5">
                By Discipline
              </p>
              <ul className="space-y-3 text-xs font-sans-clean font-light text-white/70">
                <li>
                  <Link to="/explore" className="hover:text-[#C4A47C] transition-colors">
                    Full Atlas Index
                  </Link>
                </li>
                <li>
                  <Link to="/explore?theme=heritage" className="hover:text-[#C4A47C] transition-colors">
                    Citadels &amp; Palaces
                  </Link>
                </li>
                <li>
                  <Link to="/explore?theme=wildlife" className="hover:text-[#C4A47C] transition-colors">
                    Wildlife &amp; Wilderness
                  </Link>
                </li>
                <li>
                  <Link to="/explore?theme=sacred" className="hover:text-[#C4A47C] transition-colors">
                    Sacred &amp; Monastic
                  </Link>
                </li>
                <li>
                  <Link to="/explore?season=winter" className="hover:text-[#C4A47C] transition-colors">
                    Winter Escapes
                  </Link>
                </li>
                <li>
                  <Link to="/explore?season=autumn" className="hover:text-[#C4A47C] transition-colors">
                    Autumn Journeys
                  </Link>
                </li>
              </ul>
            </div>

            {/* Group 5: Editorial & Traveler (2 cols) */}
            <div className="lg:col-span-2">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4A47C] font-sans-clean font-semibold mb-5">
                Elara
              </p>
              <ul className="space-y-3 text-xs font-sans-clean font-light text-white/70">
                <li>
                  <Link to="/about" className="hover:text-[#C4A47C] transition-colors">
                    About &amp; Approach
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="hover:text-[#C4A47C] transition-colors">
                    Field Journal
                  </Link>
                </li>
                <li>
                  <Link to="/book" className="hover:text-[#C4A47C] transition-colors">
                    Journey Planner
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="hover:text-[#C4A47C] transition-colors">
                    Traveler Dossier
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-[#C4A47C] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Subtle Global Heritage Standards Strip */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[11px] font-mono uppercase tracking-[0.18em] text-white/55">
            <div className="flex items-center gap-2.5">
              <span className="text-[#C4A47C]" aria-hidden="true">✦</span>
              <span>Global Heritage Atlas · 6 Regions</span>
            </div>
            <div className="flex items-center gap-2.5 sm:justify-center">
              <span className="text-[#C4A47C]" aria-hidden="true">◈</span>
              <span>Volume I · India Complete Collection</span>
            </div>
            <div className="flex items-center gap-2.5 sm:justify-end">
              <span className="text-[#C4A47C]" aria-hidden="true">⌖</span>
              <span>Independent Cultural Curation</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          04. CLEAN SINGLE-ROW SUB-FOOTER
      ───────────────────────────────────────────────────────────── */}
      <div className="border-t border-white/10 py-6 text-white/45 text-[11px] font-sans-clean font-light">
        <div className="mx-auto max-w-7xl px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} ELARA HERITAGE · All Rights Reserved</span>
            <span className="text-white/20">·</span>
            <a
              href="https://jayy-s.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group/credit inline-flex items-center gap-1.5 text-white/65 hover:text-white transition-colors"
            >
              <span>Crafted by</span>
              <span className="font-medium text-[#C4A47C] group-hover/credit:text-white transition-colors underline decoration-[#C4A47C]/40 underline-offset-4">
                Jayy
              </span>
              <span aria-hidden="true" className="text-[#C4A47C] group-hover/credit:text-white">↗</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link to="/explore" className="hover:text-white transition-colors">
              Atlas
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/journal" className="hover:text-white transition-colors">
              Journal
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/book" className="hover:text-white transition-colors">
              Inquire
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
