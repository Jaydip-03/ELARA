import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import DestinationsMegaMenu from "./DestinationsMegaMenu";
import { useAuth } from "../../../context/AuthContext";
import { LUXURY_EASE } from "../../common/EditorialMotion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destinationsOpen, setDestinationsOpen] = useState(false);
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isIndiaRoute =
    location.pathname.startsWith("/country/india") ||
    location.pathname.startsWith("/destination/");
  const activeContinentMatch = location.pathname.match(/^\/continent\/([^/]+)/);
  const planBookHref = isIndiaRoute
    ? "/book?country=india"
    : activeContinentMatch
    ? `/book?continent=${activeContinentMatch[1]}`
    : "/book";
  const planBookLabel = isIndiaRoute ? "Plan an India journey" : "Plan a Journey";

  const isLightHeaderRoute =
    location.pathname.startsWith("/country/") ||
    location.pathname.startsWith("/destination/") ||
    location.pathname.startsWith("/book") ||
    location.pathname.startsWith("/profile");
  const useLightSurface = scrolled || destinationsOpen || mobileMenuOpen || isLightHeaderRoute;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDestinationsOpen(false);
        setMobileMenuOpen(false);
        setUserDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navItems: { label: string; to?: string; sectionId?: string }[] = [
    { label: "Atlas", to: "/explore" },
    { label: "Journal", to: "/journal" },
    { label: "About", to: "/about" },
    { label: "Our Approach", sectionId: "our-approach" },
  ];

  const handleSectionNav = (sectionId: string) => {
    setDestinationsOpen(false);
    setMobileMenuOpen(false);
    const scrollToEl = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    if (location.pathname === "/") {
      scrollToEl();
    } else {
      navigate("/");
      setTimeout(scrollToEl, 120);
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          useLightSurface
            ? "bg-[#FAF8F5]/95 text-[#1C1B18] shadow-sm backdrop-blur-md py-4 border-b border-black/5"
            : "bg-gradient-to-b from-black/60 via-black/25 to-transparent text-white py-6 border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          {/* Brand Logo (Refined Editorial Serif) */}
          <Link
            to="/"
            className="group flex items-center gap-2.5"
            aria-label="ELARA home"
            onClick={() => {
              setMobileMenuOpen(false);
              setDestinationsOpen(false);
            }}
          >
            <span
              className={`font-serif-editorial text-2xl font-medium tracking-[0.12em] transition-colors duration-300 ${
                useLightSurface ? "text-[#1C1B18]" : "text-white"
              }`}
            >
              ELARA
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
            <span
              className={`font-serif-editorial text-2xl font-light tracking-[0.08em] transition-colors duration-300 ${
                useLightSurface
                  ? "text-[#8C827A] group-hover:text-[#1C1B18]"
                  : "text-[#D6D1C7]/80 group-hover:text-white"
              }`}
            >
              HERITAGE
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-7 xl:flex">
            {/* Destinations Trigger Button (Nelson Travel Style) */}
            <button
              type="button"
              onClick={() => setDestinationsOpen((prev) => !prev)}
              className={`group flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-200 font-sans-clean cursor-pointer ${
                destinationsOpen
                  ? "text-[#8C4A32]"
                  : useLightSurface
                  ? "text-[#5C5751] hover:text-[#1C1B18]"
                  : "text-[#F0EBE1]/90 hover:text-white"
              }`}
            >
              <span>Destinations</span>
              <svg
                className={`h-3 w-3 transition-transform duration-300 ${
                  destinationsOpen ? "rotate-180 text-[#C4A47C]" : "opacity-70 group-hover:opacity-100"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {navItems.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setDestinationsOpen(false)}
                  className={`text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-200 font-sans-clean ${
                    useLightSurface
                      ? "text-[#5C5751] hover:text-[#1C1B18]"
                      : "text-[#F0EBE1]/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => item.sectionId && handleSectionNav(item.sectionId)}
                  className={`text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-200 font-sans-clean cursor-pointer ${
                    useLightSurface
                      ? "text-[#5C5751] hover:text-[#1C1B18]"
                      : "text-[#F0EBE1]/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              )
            )}
          </div>

          {/* Right CTA */}
          <div className="hidden items-center gap-4 md:flex">
            {/* Member Vault Button */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen((p) => !p)}
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    useLightSurface
                      ? "border-black/15 bg-black/5 text-[#1C1B18] hover:border-black/30"
                      : "border-white/20 bg-white/10 text-white hover:border-white/40"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
                  <span className="truncate max-w-[120px]">
                    {(user.title && user.name.toLowerCase().startsWith(user.title.toLowerCase())
                      ? user.name.slice(user.title.length).trim()
                      : user.name
                    ).split(" ")[0]}
                  </span>
                  <svg className="w-2.5 h-2.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: LUXURY_EASE }}
                      className="absolute right-0 mt-2 w-56 rounded-[2px] bg-[#1A1916] text-[#FAF8F5] p-3 shadow-2xl border border-white/10 z-50 text-left"
                    >
                      <div className="border-b border-white/10 pb-2 mb-2">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-[#C4A47C] block">
                          TRAVELER ACCOUNT
                        </span>
                        <p className="text-xs font-serif-editorial font-medium truncate">
                          {user.title && !user.name.toLowerCase().startsWith(user.title.toLowerCase())
                            ? `${user.title} ${user.name}`
                            : user.name}
                        </p>
                        <p className="text-[10px] text-[#A8A096] truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 text-[10px] uppercase tracking-wider py-1.5 hover:text-[#C4A47C] transition-colors border-b border-white/5 font-semibold text-[#FAF8F5]"
                      >
                        <svg className="w-3 h-3 text-[#C4A47C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                        <span>Profile &amp; Trip Requests</span>
                      </Link>
                      <Link
                        to={planBookHref}
                        onClick={() => setUserDropdownOpen(false)}
                        className="block text-[10px] uppercase tracking-wider py-1.5 hover:text-[#C4A47C] transition-colors"
                      >
                        {planBookLabel}
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left text-[10px] uppercase tracking-wider text-rose-400 hover:text-rose-300 py-1.5 border-t border-white/5 mt-1 transition-colors cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                className={`text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer px-3 py-2 ${
                  useLightSurface
                    ? "text-[#5C5751] hover:text-[#1C1B18]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Sign In
              </button>
            )}

            {/* Context-aware Journey Planning CTA */}
            <Link
              to={planBookHref}
              onClick={() => setDestinationsOpen(false)}
              className="group flex items-center gap-2 rounded-full bg-[#C4A47C] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1B18] shadow-sm transition-all duration-300 hover:bg-[#B3936B] hover:text-white hover:shadow-md"
            >
              <span>{planBookLabel}</span>
              <svg
                className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setDestinationsOpen(false);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className={`flex h-10 w-10 items-center justify-center rounded border transition xl:hidden ${
              useLightSurface
                ? "border-black/15 text-[#1C1B18] hover:bg-black/5"
                : "border-white/20 text-white hover:bg-white/10"
            }`}
          >
            <span className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-4 bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-4 bg-current transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-4 bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile Drawer (rendered outside <header> so backdrop-blur doesn't trap fixed positioning) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="xl:hidden fixed inset-0 top-[72px] z-40 bg-black/55 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="xl:hidden fixed left-0 right-0 top-[72px] h-[calc(100dvh-72px)] z-50 overflow-y-auto border-t border-black/10 bg-[#FAF8F5] px-6 py-8 shadow-xl text-[#1C1B18]"
            >
              <div className="flex flex-col gap-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setDestinationsOpen(true);
                  }}
                  className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-[#C4A47C] transition flex items-center justify-between cursor-pointer"
                >
                  <span>Explore Destinations</span>
                  <span>→</span>
                </button>

                {navItems.map((item) =>
                  item.to ? (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-[#5C5751] transition hover:text-[#1C1B18]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => item.sectionId && handleSectionNav(item.sectionId)}
                      className="text-left text-xs font-semibold uppercase tracking-[0.2em] text-[#5C5751] transition hover:text-[#1C1B18] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  )
                )}
                <Link
                  to={planBookHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-3 flex items-center justify-center rounded bg-[#C4A47C] py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#1C1B18]"
                >
                  {planBookLabel}
                </Link>
                {isAuthenticated && user ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-2 w-full text-center text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1B18] py-2.5 border border-black/15 bg-white rounded-[2px]"
                    >
                      <svg className="w-3.5 h-3.5 text-[#C4A47C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.4 4.8 5.1-.8-2.5 5H7l-2.5-5 5.1.8L12 3zM7 15h10v3a2 2 0 01-2 2H9a2 2 0 01-2-2v-3z" />
                      </svg>
                      <span>Patron Profile &amp; Bookings</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-center text-xs uppercase tracking-[0.18em] text-rose-600 py-2 border border-rose-200 rounded-[2px] cursor-pointer"
                    >
                      Sign Out ({user.name.split(" ")[0]})
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal("login");
                    }}
                    className="w-full text-center text-xs uppercase tracking-[0.18em] text-[#5C5751] hover:text-[#1C1B18] py-2 border border-black/10 rounded-[2px] cursor-pointer"
                  >
                    Member Vault / Sign In
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Nelson Travel Style Destinations Mega-Menu Dropdown */}
      <DestinationsMegaMenu
        isOpen={destinationsOpen}
        onClose={() => setDestinationsOpen(false)}
      />
    </>
  );
};

export default Navbar;
