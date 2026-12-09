import React, { useState } from "react";
import { Link } from "react-router-dom";

interface DestinationItem {
  id: string;
  name: string;
  tagline?: string;
  image: string;
  href: string;
}

interface RegionData {
  id: string;
  name: string;
  destinations: DestinationItem[];
}

const REGIONS_DATA: RegionData[] = [
  {
    id: "africa",
    name: "Africa",
    destinations: [
      {
        id: "botswana",
        name: "Botswana",
        tagline: "Okavango Delta",
        image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=600&auto=format&fit=crop",
        href: "/continent/africa?country=botswana#continent-atlas",
      },
      {
        id: "kenya",
        name: "Kenya",
        tagline: "Masai Mara",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=600&auto=format&fit=crop",
        href: "/continent/africa?country=kenya#continent-atlas",
      },
      {
        id: "tanzania",
        name: "Tanzania",
        tagline: "Serengeti & Ngorongoro",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600&auto=format&fit=crop",
        href: "/continent/africa?country=tanzania#continent-atlas",
      },
      {
        id: "namibia",
        name: "Namibia",
        tagline: "Sossusvlei Dunes",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=600&auto=format&fit=crop",
        href: "/continent/africa?country=namibia#continent-atlas",
      },
      {
        id: "uganda",
        name: "Uganda",
        tagline: "Bwindi Highlands",
        image: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=600&auto=format&fit=crop",
        href: "/continent/africa?country=uganda#continent-atlas",
      },
      {
        id: "zimbabwe",
        name: "Zimbabwe",
        tagline: "Victoria Falls",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop",
        href: "/continent/africa?country=zimbabwe#continent-atlas",
      },
    ],
  },
  {
    id: "asia",
    name: "Asia",
    destinations: [
      {
        id: "japan",
        name: "Japan",
        tagline: "Kyoto & Kansai",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop",
        href: "/continent/asia?country=japan#continent-atlas",
      },
      {
        id: "india",
        name: "India",
        tagline: "Rajasthan & Mughal Forts",
        image: "/images/destinations/rajasthan_hero.jpg",
        href: "/country/india",
      },
      {
        id: "cambodia",
        name: "Cambodia",
        tagline: "Angkor Wat",
        image: "",
        href: "/continent/asia?country=cambodia#continent-atlas",
      },
      {
        id: "vietnam",
        name: "Vietnam",
        tagline: "Hoi An & Halong",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=600&auto=format&fit=crop",
        href: "/continent/asia?country=vietnam#continent-atlas",
      },
      {
        id: "bhutan",
        name: "Bhutan",
        tagline: "Tiger's Nest Monastery",
        image: "",
        href: "/continent/asia?country=bhutan#continent-atlas",
      },
      {
        id: "nepal",
        name: "Nepal",
        tagline: "Kathmandu Valley",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600&auto=format&fit=crop",
        href: "/continent/asia?country=nepal#continent-atlas",
      },
    ],
  },
  {
    id: "europe",
    name: "Europe & Mediterranean",
    destinations: [
      {
        id: "italy",
        name: "Italy",
        tagline: "Rome, Florence, Amalfi",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop",
        href: "/continent/europe?country=italy#continent-atlas",
      },
      {
        id: "greece",
        name: "Greece",
        tagline: "Athens & Cyclades",
        image: "https://images.unsplash.com/photo-1503152394-c571994fd383?q=80&w=600&auto=format&fit=crop",
        href: "/continent/europe?country=greece#continent-atlas",
      },
      {
        id: "spain",
        name: "Spain",
        tagline: "Andalusia & Alhambra",
        image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=600&auto=format&fit=crop",
        href: "/continent/europe?country=spain#continent-atlas",
      },
      {
        id: "france",
        name: "France",
        tagline: "Loire & Provence",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop",
        href: "/continent/europe?country=france#continent-atlas",
      },
    ],
  },
  {
    id: "americas",
    name: "The Americas",
    destinations: [
      {
        id: "peru",
        name: "Peru",
        tagline: "Machu Picchu & Cusco",
        image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=600&auto=format&fit=crop",
        href: "/continent/americas?country=peru#continent-atlas",
      },
      {
        id: "mexico",
        name: "Mexico",
        tagline: "Yucatán & Oaxaca",
        image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=600&auto=format&fit=crop",
        href: "/continent/americas?country=mexico#continent-atlas",
      },
      {
        id: "chile",
        name: "Chile & Patagonia",
        tagline: "Torres del Paine",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop",
        href: "/continent/americas?country=chile#continent-atlas",
      },
      {
        id: "guatemala",
        name: "Guatemala",
        tagline: "Tikal Mayan Sanctuaries",
        image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=600&auto=format&fit=crop",
        href: "/continent/americas?country=guatemala#continent-atlas",
      },
    ],
  },
  {
    id: "middleeast",
    name: "Middle East & North Africa",
    destinations: [
      {
        id: "jordan",
        name: "Jordan",
        tagline: "Petra & Wadi Rum",
        image: "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?q=80&w=600&auto=format&fit=crop",
        href: "/continent/middleeast?country=jordan#continent-atlas",
      },
      {
        id: "morocco",
        name: "Morocco",
        tagline: "Marrakech & Fes",
        image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=600&auto=format&fit=crop",
        href: "/continent/middleeast?country=morocco#continent-atlas",
      },
      {
        id: "egypt",
        name: "Egypt",
        tagline: "Giza, Luxor & Nile",
        image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=600&auto=format&fit=crop",
        href: "/continent/middleeast?country=egypt#continent-atlas",
      },
      {
        id: "oman",
        name: "Oman",
        tagline: "Wahiba Sands & Nizwa",
        image: "https://images.unsplash.com/photo-1578895101408-1a36b834405b?q=80&w=600&auto=format&fit=crop",
        href: "/continent/middleeast?country=oman#continent-atlas",
      },
    ],
  },
  {
    id: "indianocean",
    name: "Indian Ocean",
    destinations: [
      {
        id: "srilanka",
        name: "Sri Lanka",
        tagline: "Sigiriya & Cultural Triangle",
        image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=600&auto=format&fit=crop",
        href: "/continent/indianocean?country=srilanka#continent-atlas",
      },
      {
        id: "zanzibar",
        name: "Zanzibar",
        tagline: "Stone Town & Spice Coast",
        image: "https://images.unsplash.com/photo-1509233725247-49e657c54213?q=80&w=600&auto=format&fit=crop",
        href: "/continent/indianocean?country=zanzibar#continent-atlas",
      },
      {
        id: "maldives",
        name: "Maldives",
        tagline: "Private Island Atolls",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600&auto=format&fit=crop",
        href: "/continent/indianocean?country=maldives#continent-atlas",
      },
      {
        id: "mauritius",
        name: "Mauritius",
        tagline: "Le Morne Heritage",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop",
        href: "/continent/indianocean?country=mauritius#continent-atlas",
      },
    ],
  },
];

const GUEST_FAVOURITES = [
  { name: "India", href: "/country/india" },
  { name: "Kenya", href: "/country/kenya" },
  { name: "Tanzania", href: "/country/tanzania" },
  { name: "Botswana", href: "/country/botswana" },
  { name: "Japan", href: "/country/japan" },
  { name: "Namibia", href: "/country/namibia" },
  { name: "Italy", href: "/country/italy" },
  { name: "Cambodia", href: "/country/cambodia" },
  { name: "Sri Lanka", href: "/country/srilanka" },
  { name: "Peru", href: "/country/peru" },
  { name: "Greece", href: "/country/greece" },
  { name: "Jordan", href: "/country/jordan" },
];

interface DestinationsMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const DestinationsMegaMenu: React.FC<DestinationsMegaMenuProps> = ({ isOpen, onClose }) => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>("africa");

  if (!isOpen) return null;

  const currentRegion =
    REGIONS_DATA.find((r) => r.id === selectedRegionId) || REGIONS_DATA[0];

  return (
    <>
      {/* Background Scrim Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mega Menu Dropdown Container */}
      <div
        className="fixed left-0 right-0 top-0 z-50 pt-20 sm:pt-24 pb-10 bg-[#FAF8F5] text-[#1C1B18] shadow-2xl border-b border-black/10 animate-slideDown max-h-[92vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Explore Destinations Menu"
      >
        {/* Top bar with close button & Header label */}
        <div className="mx-auto max-w-7xl px-6 md:px-10 mb-6 pb-4 border-b border-black/10 flex items-center justify-between">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C827A] font-sans-clean font-medium">
            Explore Destinations
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-sans-clean text-[#5C5751] hover:text-[#1C1B18] transition-colors cursor-pointer"
          >
            <span>Close</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 3-Column Architecture (Nelson Travel formula) */}
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Column 1 (Left ~28%): GUEST FAVOURITES */}
            <div className="lg:col-span-3 lg:border-r lg:border-black/10 lg:pr-8">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8C827A] font-sans-clean mb-6">
                Guest Favourites
              </h4>

              <div className="grid grid-cols-2 gap-2.5">
                {GUEST_FAVOURITES.map((fav) => (
                  <Link
                    key={fav.name}
                    to={fav.href}
                    onClick={onClose}
                    className="flex h-11 items-center justify-center border border-black/10 bg-white px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1B18] transition-all duration-300 hover:border-[#1C1B18] hover:bg-[#1C1B18] hover:text-white shadow-2xs text-center"
                  >
                    {fav.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 2 (Middle ~28%): EXPLORE BY REGION */}
            <div className="lg:col-span-4 lg:border-r lg:border-black/10 lg:pr-8">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8C827A] font-sans-clean mb-6">
                Explore by Region
              </h4>

              <div className="flex flex-col space-y-1">
                {REGIONS_DATA.map((region) => {
                  const isSelected = region.id === selectedRegionId;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onMouseEnter={() => setSelectedRegionId(region.id)}
                      onClick={() => setSelectedRegionId(region.id)}
                      className={`flex w-full items-center justify-between py-3.5 px-3 rounded-xs text-left transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-black/5 text-[#1C1B18] font-medium"
                          : "text-[#5C5751] hover:text-[#1C1B18] hover:bg-black/2.5"
                      }`}
                    >
                      <span className="font-serif-editorial text-xl sm:text-2xl font-normal tracking-wide">
                        {region.name}
                      </span>
                      <svg
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isSelected
                            ? "text-[#C4A47C] translate-x-1"
                            : "text-black/30"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  );
                })}
              </div>

              {/* View All Link */}
              <div className="mt-8 pt-6 border-t border-black/10">
                <Link
                  to="/explore"
                  onClick={onClose}
                  className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-sans-clean font-bold text-[#C4A47C] hover:text-[#1C1B18] transition-colors"
                >
                  <span>View All Destinations</span>
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Column 3 (Right ~44%): DYNAMIC REGIONAL PHOTO GRID */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between mb-6">
                <Link
                  to={`/continent/${currentRegion.id}`}
                  onClick={onClose}
                  className="group inline-flex items-center gap-1.5"
                >
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8C827A] group-hover:text-[#1C1B18] font-sans-clean transition-colors">
                    Featured in {currentRegion.name}
                  </h4>
                  <span className="text-[11px] text-[#C4A47C] transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                </Link>
                <Link
                  to={`/continent/${currentRegion.id}`}
                  onClick={onClose}
                  className="text-[10px] uppercase tracking-[0.2em] text-[#C4A47C] hover:text-[#1C1B18] font-sans-clean transition-colors font-medium"
                >
                  {currentRegion.name} Guide →
                </Link>
              </div>

              {/* Destination Image Cards Grid */}
              <div className="grid grid-cols-2 gap-3.5">
                {currentRegion.destinations.map((dest) => (
                  <Link
                    key={dest.id}
                    to={`/country/${dest.id}`}
                    onClick={onClose}
                    className="group relative aspect-[16/10] overflow-hidden bg-[#132229] shadow-md rounded-[2px]"
                  >
                    {/* Background image or restrained typographic plate */}
                    {dest.image ? (
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-full w-full bg-[radial-gradient(circle_at_25%_25%,rgba(196,164,124,0.22),transparent_60%),linear-gradient(135deg,#132229_0%,#0B1519_100%)]" />
                    )}

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/95 group-hover:via-black/50" />

                    {/* Destination name centered */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center z-10 text-white">
                      <h5 className="font-serif-editorial text-lg sm:text-xl font-normal tracking-[0.06em] uppercase text-white drop-shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                        {dest.name}
                      </h5>
                      {dest.tagline && (
                        <p className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-[#C4A47C] opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans-clean">
                          {dest.tagline}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default DestinationsMegaMenu;
