import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { LUXURY_EASE } from "../../common/EditorialMotion";

interface TravelVideoScene {
  id: string;
  name: string;
  region: string;
  coordinates: string;
  videoSrc: string;
}

const SCENE_DURATION_MS = 10000;

const TRAVEL_HERITAGE_SCENES: TravelVideoScene[] = [
  {
    id: "trans-himalayan-peaks",
    name: "Trans-Himalayan Monasteries & High Passes",
    region: "Ladakh & The Himalayas",
    coordinates: "34.1526° N, 77.5771° E",
    videoSrc: "https://assets.mixkit.co/videos/4132/4132-1080.mp4",
  },
  {
    id: "ancient-egyptian-sanctuaries",
    name: "Pharaonic Temples & Ancient Antiquities",
    region: "Nile Valley & Classical World",
    coordinates: "25.7188° N, 32.6573° E",
    videoSrc: "https://assets.mixkit.co/videos/45401/45401-720.mp4",
  },
  {
    id: "wilderness-safari-reserves",
    name: "Wildlife & the Great Migration",
    region: "Kenya & Tanzania · East Africa",
    coordinates: "2.3333° S, 34.8333° E",
    videoSrc: "https://assets.mixkit.co/videos/3668/3668-1080.mp4",
  },
  {
    id: "aerial-alpine-frontiers",
    name: "Aerial Mountain Ridges & Cloud Valleys",
    region: "Andes & Trans-Himalaya",
    coordinates: "13.1631° S, 72.5450° W",
    videoSrc: "https://assets.mixkit.co/videos/3371/3371-1080.mp4",
  },
];

const Hero = () => {
  // Start on a cultural heritage scene (also lightest stream at ~8.7 MB for reliable first paint).
  const [activeVideoIndex, setActiveVideoIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSceneIds, setFailedSceneIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTheme, setSelectedTheme] = useState("all");
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const activeVideoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (selectedTheme !== "all") params.set("theme", selectedTheme);
    const qs = params.toString();
    navigate(qs ? `/explore?${qs}` : "/explore");
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const mediaOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  // Rotate through full-screen video scenes; reset timer on manual selection and respect reduced motion/pause.
  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;

    const timer = setInterval(() => {
      setActiveVideoIndex((prev) => (prev + 1) % TRAVEL_HERITAGE_SCENES.length);
    }, SCENE_DURATION_MS);

    return () => clearInterval(timer);
  }, [activeVideoIndex, isPaused, shouldReduceMotion]);

  const currentScene = TRAVEL_HERITAGE_SCENES[activeVideoIndex];
  const nextScene = TRAVEL_HERITAGE_SCENES[(activeVideoIndex + 1) % TRAVEL_HERITAGE_SCENES.length];

  useEffect(() => {
    const videoEl = activeVideoRef.current;
    if (!videoEl) return;
    videoEl.muted = true;
    videoEl.play().catch(() => {});
  }, [currentScene.id]);

  const handleVideoError = (sceneId: string) => {
    setFailedSceneIds((prev) => (prev.includes(sceneId) ? prev : [...prev, sceneId]));
    const nextIdx = (activeVideoIndex + 1) % TRAVEL_HERITAGE_SCENES.length;
    const nextId = TRAVEL_HERITAGE_SCENES[nextIdx].id;
    if (!failedSceneIds.includes(nextId) && nextId !== sceneId) {
      setActiveVideoIndex(nextIdx);
    }
  };

  const isCurrentSceneFailed = failedSceneIds.includes(currentScene.id);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#0C171A] text-white flex flex-col justify-between"
    >
      {/* Preload only metadata for the next clip so it doesn't compete with active stream bandwidth */}
      <video
        key={`preload-${nextScene.id}`}
        src={nextScene.videoSrc}
        preload="metadata"
        muted
        playsInline
        className="hidden"
        aria-hidden="true"
      />

      {/* Full-bleed unobstructed video cinema */}
      <motion.div
        style={{ y: mediaY, opacity: mediaOpacity }}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.35, ease: LUXURY_EASE }}
            className="absolute inset-0"
          >
            {isCurrentSceneFailed ? (
              <div
                aria-hidden="true"
                className="h-full w-full bg-[radial-gradient(circle_at_30%_25%,#243C47_0%,#132229_55%,#0C171A_100%)]"
              />
            ) : (
              <video
                ref={activeVideoRef}
                key={currentScene.videoSrc}
                src={currentScene.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                onCanPlay={(e) => {
                  e.currentTarget.play().catch(() => {});
                }}
                onError={() => handleVideoError(currentScene.id)}
                className="h-full w-full object-cover object-center"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Atmospheric Cinema Scrims — keep middle frame open while anchoring bottom legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070E10]/70 via-[#070E10]/20 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/50 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#070E10]/95 via-[#070E10]/45 to-transparent" />
      </motion.div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-24 sm:h-28 shrink-0" aria-hidden="true" />

      {/* Lower-Third Editorial Composition */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 pb-8 sm:pb-10 flex-1 flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          {/* Left: Poetic Headline & Subtitle */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C4A47C]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-[#E8DCC9] font-sans-clean">
                Elara Heritage · Global Cultural Atlas
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.18, ease: LUXURY_EASE }}
              className="font-serif-editorial text-5xl sm:text-7xl lg:text-[88px] font-light leading-[0.94] tracking-tight text-white"
            >
              Journeys into{" "}
              <span className="block italic font-normal text-[#E8DCC9]">
                living heritage.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.32, ease: LUXURY_EASE }}
              className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#F0EBE1]/85 font-sans-clean font-light"
            >
              Unhurried expeditions into the world&apos;s historical sanctuaries,
              sacred architecture, and enduring landscapes.
            </motion.p>
          </div>

          {/* Right: Minimalist Glassmorphic Atlas Search + Volume I Shortcut */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42, ease: LUXURY_EASE }}
            className="w-full lg:max-w-md space-y-3.5"
          >
            <form
              onSubmit={handleQuickSearch}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-full border border-white/25 bg-black/35 p-1.5 backdrop-blur-md shadow-2xl"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Where to? (e.g. Rajasthan, Kyoto, Kenya)"
                aria-label="Search destinations"
                className="flex-1 min-w-0 bg-transparent px-4 py-2 text-xs sm:text-sm text-white placeholder-white/60 outline-none font-sans-clean"
              />
              <div className="flex items-center gap-1.5">
                <select
                  value={selectedTheme}
                  onChange={(e) => setSelectedTheme(e.target.value)}
                  aria-label="Select travel theme"
                  className="bg-white/10 border border-white/15 rounded-full px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#E8DCC9] outline-none cursor-pointer"
                >
                  <option value="all" className="bg-[#132229] text-white">All Themes</option>
                  <option value="heritage" className="bg-[#132229] text-white">Heritage</option>
                  <option value="wildlife" className="bg-[#132229] text-white">Wilderness</option>
                  <option value="sacred" className="bg-[#132229] text-white">Sacred</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C4A47C] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#132229] transition-colors hover:bg-[#FAF8F5] cursor-pointer whitespace-nowrap"
                >
                  <span>Explore</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-3 px-2">
              <Link
                to="/country/india"
                className="group inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#E8DCC9]/85 hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Begin with Volume I: India</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/explore"
                className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-white/60 hover:text-white transition-colors whitespace-nowrap"
              >
                Full Atlas
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Dock */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.54, ease: LUXURY_EASE }}
          className="mt-8 pt-5 border-t border-white/15 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4"
        >
          {/* Left: Scene Progress & Pause */}
          <div className="flex items-center gap-3 sm:w-72">
            <span className="font-mono text-[11px] font-medium tracking-widest text-[#C4A47C]">
              0{activeVideoIndex + 1}{" "}
              <span className="text-white/40">/ 0{TRAVEL_HERITAGE_SCENES.length}</span>
            </span>
            <div className="flex items-center gap-1.5">
              {TRAVEL_HERITAGE_SCENES.map((scene, index) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveVideoIndex(index)}
                  aria-label={`View ${scene.name}`}
                  aria-pressed={index === activeVideoIndex}
                  className={`relative h-1 overflow-hidden rounded-full transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4A47C] ${
                    index === activeVideoIndex
                      ? "w-8 bg-white/25"
                      : "w-2.5 bg-white/25 hover:bg-white/55"
                  }`}
                >
                  {index === activeVideoIndex && !isPaused && !shouldReduceMotion && (
                    <motion.span
                      key={`${currentScene.id}-progress`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SCENE_DURATION_MS / 1000, ease: "linear" }}
                      className="absolute inset-0 origin-left rounded-full bg-[#C4A47C]"
                    />
                  )}
                  {index === activeVideoIndex && (isPaused || shouldReduceMotion) && (
                    <span className="absolute inset-0 rounded-full bg-[#C4A47C]" />
                  )}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume scene rotation" : "Pause scene rotation"}
              className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[9px] text-white/80 hover:border-[#C4A47C] hover:text-white transition-colors cursor-pointer"
            >
              {isPaused ? "▶" : "❚❚"}
            </button>
          </div>

          {/* Center: Scroll Cue */}
          <div className="hidden md:flex items-center gap-3 mx-auto">
            <div className="h-6 w-[1px] bg-[#C4A47C]/40 relative overflow-hidden">
              <div className="absolute inset-0 bg-[#C4A47C] animate-scroll-line" />
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/75 font-sans-clean">
              Scroll to explore
            </span>
          </div>

          {/* Right: Scene Credit & Coordinates */}
          <div className="flex items-center gap-2.5 text-white/85 font-sans-clean text-xs sm:w-72 justify-end ml-auto sm:ml-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
                className="text-right"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#C4A47C]">
                  {currentScene.coordinates} · {currentScene.region}
                </p>
                <p className="text-[11px] tracking-wide text-neutral-200 truncate max-w-[210px] sm:max-w-[260px]">
                  {currentScene.name}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
