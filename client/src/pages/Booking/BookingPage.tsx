import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { apiUrl } from "../../config/api";
import { CONTINENTS_DATA } from "../../data/continentData";
import BookingSummarySidebar from "../../components/booking/BookingSummarySidebar";
import type { BookingState } from "../../components/booking/BookingSummarySidebar";
import { JourneyPass } from "../../components/booking/JourneyPass";

interface ItineraryOption {
  id: string;
  destinationId: string;
  title: string;
  duration: string;
  totalNights: number;
  pricePerPerson: number;
  image: string;
  tagline: string;
  route: string[];
}

interface SanctuaryOption {
  id: string;
  name: string;
  location: string;
  image: string;
  standardTier: string;
  presidentialTier: string;
  presidentialUpgradePerNight: number;
  description: string;
}

const INDIA_ITINERARIES: ItineraryOption[] = [
  {
    id: "maratha-empire-heritage",
    destinationId: "maratha-citadels",
    title: "Fortresses of Shivaji: Maratha Empire & Deccan Antiquity",
    duration: "11 Days / 10 Nights",
    totalNights: 10,
    pricePerPerson: 7400,
    image: "/images/destinations/maratha_landmark_raigad.jpg",
    tagline: "Sahyadri Mountains · Raigad · Pune · Ellora Caves",
    route: ["Mumbai", "Raigad Fort", "Pune", "Aurangabad", "Ellora Caves"],
  },
  {
    id: "classic-rajasthan-grandeur",
    destinationId: "rajasthan-grandeur",
    title: "Grand Palaces of Rajasthan & Agra",
    duration: "14 Days / 13 Nights",
    totalNights: 13,
    pricePerPerson: 8800,
    image: "/images/destinations/rajasthan_landmark_udaipur.jpg",
    tagline: "Delhi · Agra Taj Mahal · Jaipur · Jodhpur · Udaipur",
    route: ["Delhi", "Agra", "Jaipur", "Jodhpur", "Udaipur"],
  },
  {
    id: "northern-kerala-explorer",
    destinationId: "kerala-backwaters",
    title: "Tropical Malabar & The Kerala Backwaters",
    duration: "12 Days / 11 Nights",
    totalNights: 11,
    pricePerPerson: 6900,
    image: "/images/destinations/kerala_munnar_tea.jpg",
    tagline: "Fort Kochi · Alleppey Houseboat · Vembanad · Munnar",
    route: ["Kochi", "Alleppey", "Kumarakom", "Munnar Highlands"],
  },
  {
    id: "spiritual-ganges-corridor",
    destinationId: "sacred-ganges",
    title: "Varanasi, Khajuraho & The Sacred Ganges",
    duration: "10 Days / 9 Nights",
    totalNights: 9,
    pricePerPerson: 7200,
    image: "/images/destinations/ganges_landmark_khajuraho.jpg",
    tagline: "Varanasi Ghats · Sarnath Deer Park · Khajuraho Temples",
    route: ["Delhi", "Varanasi", "Sarnath", "Khajuraho"],
  },
  {
    id: "ladakh-himalayas-expedition",
    destinationId: "ladakh-himalayas",
    title: "Ladakh & The Trans-Himalayan Monasteries",
    duration: "11 Days / 10 Nights",
    totalNights: 10,
    pricePerPerson: 8200,
    image: "/images/destinations/ladakh_pangong.jpg",
    tagline: "Leh Palace · Thiksey Gompa · Pangong Lake · Nubra Dunes",
    route: ["Leh", "Thiksey", "Pangong Tso", "Nubra Valley"],
  },
];

const SANCTUARIES: SanctuaryOption[] = [
  {
    id: "taj-mahal-palace",
    name: "The Taj Mahal Palace & Tower",
    location: "Colaba Waterfront, Mumbai",
    image: "/images/destinations/maratha_stay_taj_palace.jpg",
    standardTier: "Luxury Heritage Sea Facing Room",
    presidentialTier: "The Rajput Grand Presidential Suite",
    presidentialUpgradePerNight: 350,
    description: "Legendary 1903 palace directly overlooking the Gateway of India.",
  },
  {
    id: "rambagh-palace",
    name: "Rambagh Palace",
    location: "Jaipur, Rajasthan",
    image: "/images/destinations/rajasthan_rambagh.jpg",
    standardTier: "Palace Heritage Chamber",
    presidentialTier: "The Grand Presidential Suryavanshi Suite",
    presidentialUpgradePerNight: 550,
    description: "Former official residence of the Maharaja of Jaipur set in 47 manicured acres.",
  },
  {
    id: "taj-lake-palace",
    name: "Taj Lake Palace",
    location: "Lake Pichola, Udaipur",
    image: "/images/destinations/rajasthan_stay_lake_palace.jpg",
    standardTier: "Luxury Lake View Palace Suite",
    presidentialTier: "The Grand Royal Shambhu Prakash Suite",
    presidentialUpgradePerNight: 650,
    description: "18th-century white marble island palace floating on the waters of Lake Pichola.",
  },
  {
    id: "kumarakom-lake-resort",
    name: "Kumarakom Lake Resort",
    location: "Vembanad Lake, Kerala",
    image: "/images/destinations/kerala_backwater_resort.jpg",
    standardTier: "Heritage Meandering Pool Villa",
    presidentialTier: "Presidential Lakefront Plunge Pool Pavilion",
    presidentialUpgradePerNight: 280,
    description: "Traditional 16th-century wooden manas along tranquil backwater pool canals.",
  },
  {
    id: "brijrama-palace",
    name: "BrijRama Palace",
    location: "Darbhanga Ghat, Varanasi",
    image: "/images/destinations/ganges_brijrama.jpg",
    standardTier: "Nadidhara Sacred River View Chamber",
    presidentialTier: "The Maharaja Sacred Ganges Balcony Suite",
    presidentialUpgradePerNight: 380,
    description: "18th-century stone fortress palace rising dramatically from the sacred river ghats.",
  },
  {
    id: "chamba-camp-thiksey",
    name: "The Grand Dragon & Luxury Glamping",
    location: "Leh Valley & Nubra, Ladakh",
    image: "/images/destinations/ladakh_luxury_camp.jpg",
    standardTier: "Luxury Solar Heated Heritage Suite",
    presidentialTier: "Presidential Glamping Tent with Maitreya Vistas",
    presidentialUpgradePerNight: 450,
    description: "Ultra-luxury heated colonial safari encampment beneath snowcapped peaks.",
  },
];

const PRIVILEGES_CATALOG = [
  {
    id: "epigraphist-guide",
    name: "Local history guide",
    description: "Tell us if you would like a specialist local guide; availability and cost are confirmed later.",
    price: 0,
    included: false,
  },
  {
    id: "dawn-solitude-clearance",
    name: "Early visit where available",
    description: "Share your interest in quieter visiting hours. Access depends on each site's rules and schedule.",
    price: 0,
    included: false,
  },
  {
    id: "private-solar-charter",
    name: "Private backwater boat",
    description: "Ask about a private boat experience; route, operator and price are confirmed after review.",
    price: 450,
    included: false,
  },
  {
    id: "helicopter-transfer",
    name: "Private flight transfer",
    description: "Request a private transfer option; feasibility and price depend on the route.",
    price: 2400,
    included: false,
  },
  {
    id: "ayurvedic-diagnostics",
    name: "Wellness experience",
    description: "Share your interest in a locally available wellness experience.",
    price: 320,
    included: false,
  },
  {
    id: "rooftop-aarti-terrace",
    name: "Evening Ganges ceremony",
    description: "Ask about suitable viewing options; access and availability are not guaranteed.",
    price: 0,
    included: false,
  },
];

export const BookingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { user, token, isAuthenticated, openAuthModal } = useAuth();

  // Determine initial itinerary or global region from query params
  const paramItinerary = searchParams.get("itinerary");
  const paramDestination = searchParams.get("destination");
  const paramSanctuary = searchParams.get("sanctuary");
  const paramContinent = searchParams.get("continent")?.toLowerCase() || "";
  const paramCountry = searchParams.get("country")?.toLowerCase() || "";

  const isExplicitIndia =
    paramCountry === "india" || Boolean(paramItinerary) || Boolean(paramDestination);
  const initialContinent =
    (paramContinent && CONTINENTS_DATA[paramContinent]) ||
    Object.values(CONTINENTS_DATA).find((cont) =>
      cont.countries.some((c) => c.id === paramCountry)
    ) ||
    CONTINENTS_DATA.asia;
  const initialScope: "india" | "global" =
    !isExplicitIndia && (Boolean(paramContinent) || (Boolean(paramCountry) && paramCountry !== "india"))
      ? "global"
      : "india";

  const initialItinerary =
    INDIA_ITINERARIES.find(
      (it) => it.id === paramItinerary || it.destinationId === paramDestination
    ) || INDIA_ITINERARIES[1]; // Default to Rajasthan

  const initialSanctuary =
    SANCTUARIES.find((s) => s.id === paramSanctuary) || SANCTUARIES[1];

  // Booking Flow Steps: 1 (Blueprint) -> 2 (Palace) -> 3 (Privileges) -> 4 (Traveler) -> 5 (Request sent)
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [inquiryScope, setInquiryScope] = useState<"india" | "global">(initialScope);
  const [selectedContinentId, setSelectedContinentId] = useState<string>(initialContinent.id);
  const [selectedGlobalCountryId, setSelectedGlobalCountryId] = useState<string>(() => {
    const matched = initialContinent.countries.find((c) => c.id === paramCountry);
    return matched ? matched.id : initialContinent.countries[0]?.id || "japan";
  });

  const activeContinent = CONTINENTS_DATA[selectedContinentId] || CONTINENTS_DATA.asia;
  const activeGlobalCountry =
    activeContinent.countries.find((c) => c.id === selectedGlobalCountryId) ||
    activeContinent.countries[0];
  const isGlobalInquiry = inquiryScope === "global";

  // Core State
  const [selectedItinerary, setSelectedItinerary] = useState<ItineraryOption>(initialItinerary);
  const [travelWindow, setTravelWindow] = useState<string>("Flexible — to discuss");
  const [partySize, setPartySize] = useState<number>(2);
  const [partyDescription, setPartyDescription] = useState<string>("2 Travelers (Couple)");

  // Palace & Suite State (start clean at standard room + no pre-selected paid add-ons)
  const [selectedSanctuary, setSelectedSanctuary] = useState<SanctuaryOption>(initialSanctuary);
  const [suiteTierChoice, setSuiteTierChoice] = useState<"standard" | "presidential">("standard");

  // Privileges State
  const [selectedPrivilegeIds, setSelectedPrivilegeIds] = useState<string[]>([]);

  // Traveler Dossier State
  const [title, setTitle] = useState(user?.title || "");
  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [dietary, setDietary] = useState(user?.dietaryPreferences || "");
  const [specialNotes, setSpecialNotes] = useState("");
  const [invitationCode, setInvitationCode] = useState("");
  const [inviteStatus, setInviteStatus] = useState<"idle" | "checking" | "valid" | "invalid">("idle");
  const [inviteMessage, setInviteMessage] = useState<string | null>(null);

  // Submission & Request State
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<{
    referenceCode: string;
    totalInvestment: number;
    isInvitedGuest?: boolean;
  } | null>(null);
  const [emailPreviewUrl, setEmailPreviewUrl] = useState<string | null>(null);
  const [emailMode, setEmailMode] = useState<"smtp" | "ethereal" | "simulated">("simulated");

  // Sync user profile if login state changes
  useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.name);
      if (!email) setEmail(user.email);
      if (!phone && user.phone) setPhone(user.phone);
      if (user.title) setTitle(user.title);
    }
  }, [user, fullName, email, phone]);

  // Build BookingState for Sidebar
  const currentSuitePricePerNight =
    suiteTierChoice === "presidential" ? selectedSanctuary.presidentialUpgradePerNight : 0;

  const currentSelectedPrivileges = PRIVILEGES_CATALOG.filter((p) =>
    selectedPrivilegeIds.includes(p.id)
  );

  const bookingState: BookingState = isGlobalInquiry
    ? {
        itineraryId: `${activeContinent.id}-${activeGlobalCountry.id}`,
        itineraryTitle: `${activeGlobalCountry.name} Cultural Inquiry (${activeContinent.name})`,
        duration: "Custom Pacing",
        thumbnail: activeGlobalCountry.image || activeContinent.heroImage,
        travelWindow,
        partySize,
        partyDescription,
        sanctuaryId: "regional-preference",
        sanctuaryName: "To be recommended by regional specialist",
        suiteTier: "Tailored to preference",
        suitePricePerNight: 0,
        selectedPrivileges: [],
        basePricePerPerson: 0,
      }
    : {
        itineraryId: selectedItinerary.id,
        itineraryTitle: selectedItinerary.title,
        duration: selectedItinerary.duration,
        thumbnail: selectedItinerary.image,
        travelWindow,
        partySize,
        partyDescription,
        sanctuaryId: selectedSanctuary.id,
        sanctuaryName: selectedSanctuary.name,
        suiteTier:
          suiteTierChoice === "presidential"
            ? selectedSanctuary.presidentialTier
            : selectedSanctuary.standardTier,
        suitePricePerNight: currentSuitePricePerNight,
        selectedPrivileges: currentSelectedPrivileges,
        basePricePerPerson: selectedItinerary.pricePerPerson,
      };

  const togglePrivilege = (id: string) => {
    setSelectedPrivilegeIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleApplyInviteCode = async () => {
    const trimmed = invitationCode.trim();
    if (!trimmed) {
      setInviteStatus("idle");
      setInviteMessage(null);
      return;
    }
    setInviteStatus("checking");
    setInviteMessage(null);
    try {
      const res = await fetch(apiUrl("/api/bookings/validate-invite"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: trimmed }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        setInviteStatus("valid");
        setInvitationCode(data.code || trimmed.toUpperCase());
        setInviteMessage(data.message || "Invitation recognized — your request will be marked as an Invited Guest.");
      } else {
        setInviteStatus("invalid");
        setInviteMessage(data.message || "Invitation code not recognized. You can still submit your request normally.");
      }
    } catch {
      setInviteStatus("invalid");
      setInviteMessage("Could not verify invitation code right now. You can still submit your request.");
    }
  };

  // Send a trip request for follow-up; this does not reserve or charge anything.
  const handleFinalSubmit = async () => {
    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubmissionError("Enter your name and a valid email address so we can follow up.");
      return;
    }

    setSubmitting(true);
    setSubmissionError(null);
    const baseTotal = isGlobalInquiry ? 0 : selectedItinerary.pricePerPerson * partySize;
    const suiteUpgradeTotal = isGlobalInquiry ? 0 : currentSuitePricePerNight * selectedItinerary.totalNights;
    const privilegesTotal = isGlobalInquiry ? 0 : currentSelectedPrivileges.reduce((acc, p) => acc + p.price, 0);
    const totalInvestment = baseTotal + suiteUpgradeTotal + privilegesTotal;

    const payload = {
      countryId: isGlobalInquiry ? activeGlobalCountry.id : "india",
      destinationId: isGlobalInquiry ? activeGlobalCountry.id : selectedItinerary.destinationId,
      itineraryTitle: bookingState.itineraryTitle,
      duration: bookingState.duration,
      travelWindow,
      partySize,
      partyDescription,
      sanctuaryName: bookingState.sanctuaryName,
      suiteTier: bookingState.suiteTier,
      privileges: isGlobalInquiry ? [] : currentSelectedPrivileges.map((p) => p.name),
      invitationCode: inviteStatus === "valid" ? invitationCode.trim() : "",
      leadTraveler: {
        title,
        name: fullName.trim(),
        email: email.trim(),
        phone,
        dietaryPreferences: dietary,
        specialNotes,
      },
      financials: {
        basePrice: baseTotal,
        suiteUpgrade: suiteUpgradeTotal,
        addOnsPrice: privilegesTotal,
        totalInvestment,
        depositPaid: 0,
        balanceDue: 0,
      },
    };

    try {
      const res = await fetch(apiUrl("/api/bookings"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success && data.data) {
        setSubmittedInquiry({
          referenceCode: data.data.referenceCode,
          totalInvestment,
          isInvitedGuest: Boolean(data.data.isInvitedGuest),
        });
        setEmailPreviewUrl(data.previewUrl || null);
        setEmailMode(data.emailMode || "simulated");
        setCurrentStep(5);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        throw new Error(data.message || "We could not send your trip request. Please try again.");
      }
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "We could not send your trip request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean antialiased selection:bg-[#C4A47C]/30 pt-28 sm:pt-36 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb & Subnav */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.25em] text-[#8C827A] mb-8 font-medium">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#1C1B18] transition-colors">Home</Link>
            <span className="text-black/25">/</span>
            <Link
              to={isGlobalInquiry ? `/continent/${activeContinent.id}` : "/country/india"}
              className="hover:text-[#1C1B18] transition-colors"
            >
              {isGlobalInquiry ? activeContinent.name : "India Atlas"}
            </Link>
            <span className="text-black/25">/</span>
            <span className="text-[#8C4A32] font-semibold">
              {isGlobalInquiry ? `Inquire about ${activeGlobalCountry.name}` : "Plan an India journey"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#14120E] text-[#C4A47C] rounded-[2px] font-mono text-[10px] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Signed in: {user?.name}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                className="inline-flex items-center gap-2 px-3 py-1 bg-black/5 hover:bg-black/10 text-[#1C1B18] rounded-[2px] border border-black/10 font-mono text-[10px] uppercase tracking-wider cursor-pointer"
              >
                <span>Already have an account? Sign in</span>
                <span>→</span>
              </button>
            )}
          </div>
        </div>

        {/* Stepper Header */}
        <div className="mb-10 pb-6 border-b border-black/10">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#8C4A32] font-semibold block mb-2">
            {isGlobalInquiry ? "GLOBAL JOURNEY INQUIRY" : "INDIA JOURNEY PLANNER"}
          </span>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18] mb-6">
            {isGlobalInquiry
              ? `Inquire about ${activeGlobalCountry.name}`
              : "Shape a journey through India"}
          </h1>

          {/* Stepper Pill Indicators (Desktop full labels, Mobile crisp short labels) */}
          <div className="grid grid-cols-5 gap-1.5 sm:gap-4 max-w-4xl">
            {[
              { step: 1, label: "01 Blueprint", shortLabel: "01 Route" },
              { step: 2, label: "02 Stay", shortLabel: "02 Stay" },
              { step: 3, label: "03 Experiences", shortLabel: "03 Focus" },
              { step: 4, label: "04 Details", shortLabel: "04 Info" },
              { step: 5, label: "05 Sent", shortLabel: "05 Sent" },
            ].map((s) => {
              const isPast = currentStep > s.step;
              const isCurrent = currentStep === s.step;
              const canJump = isPast && currentStep !== 5;
              return (
                <button
                  key={s.step}
                  type="button"
                  disabled={!canJump && !isCurrent}
                  onClick={() => {
                    if (canJump) setCurrentStep(s.step);
                  }}
                  className={`py-2 px-1 text-center border-b-2 transition-all ${
                    canJump ? "cursor-pointer" : "cursor-default"
                  } ${
                    isCurrent
                      ? "border-[#8C4A32] text-[#8C4A32] font-bold"
                      : isPast
                      ? "border-emerald-600 text-emerald-800 font-medium"
                      : "border-black/10 text-[#6B655E]"
                  }`}
                >
                  <span className="hidden sm:block text-[10px] font-mono tracking-wider uppercase truncate">
                    {s.label}
                  </span>
                  <span className="sm:hidden text-[9px] font-mono tracking-wide uppercase block">
                    {s.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Sticky Mobile Estimate Bar (visible below lg breakpoint while configuring Steps 1-4) */}
        {currentStep < 5 && (
          <div className="lg:hidden sticky top-[72px] z-30 mb-6 rounded-[3px] bg-[#14120E]/95 backdrop-blur-md text-white px-4 py-3 flex items-center justify-between gap-4 border border-[#C4A47C]/30 shadow-md">
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#C4A47C] truncate">
                {bookingState.duration} · {partySize} {partySize === 1 ? "Traveler" : "Travelers"}
              </p>
              <p className="font-serif-editorial text-sm truncate text-white">
                {bookingState.itineraryTitle}
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/60 block">
                Estimate
              </span>
              <span className="font-serif-editorial text-lg font-semibold text-[#C4A47C]">
                {isGlobalInquiry
                  ? "Custom"
                  : `$${(
                      selectedItinerary.pricePerPerson * partySize +
                      currentSuitePricePerNight * selectedItinerary.totalNights +
                      currentSelectedPrivileges.reduce((acc, p) => acc + p.price, 0)
                    ).toLocaleString()}`}
              </span>
            </div>
          </div>
        )}

        {/* Two-Column Layout (Content on Left, Sticky Calculation on Right) */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">
          
          {/* Main Wizard Area (Left ~66%) */}
          <div className="w-full lg:w-[66%] space-y-8">
            
            {/* ─────────────────────────────────────────────────────────────
                STEP 1: BLUEPRINT & TRAVEL WINDOW
            ───────────────────────────────────────────────────────────── */}
            {currentStep === 1 && (
              <div className="space-y-8 animate-fadeIn">
                {/* Global vs India Volume I Scope Switcher */}
                <div className="flex flex-wrap gap-2 border-b border-black/10 pb-5">
                  <button
                    type="button"
                    onClick={() => setInquiryScope("india")}
                    className={`px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.18em] rounded-[2px] border transition-colors cursor-pointer ${
                      !isGlobalInquiry
                        ? "bg-[#132229] text-[#F4D7A5] border-[#132229]"
                        : "bg-white text-[#5A554E] border-black/15 hover:border-[#132229]"
                    }`}
                  >
                    India · Volume I (Complete Collection)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryScope("global")}
                    className={`px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.18em] rounded-[2px] border transition-colors cursor-pointer ${
                      isGlobalInquiry
                        ? "bg-[#132229] text-[#F4D7A5] border-[#132229]"
                        : "bg-white text-[#5A554E] border-black/15 hover:border-[#132229]"
                    }`}
                  >
                    Global Regional Inquiry (28 Countries)
                  </button>
                </div>

                {isGlobalInquiry ? (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] font-normal mb-2">
                        Select Region &amp; Destination
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5A554E] font-light">
                        Share where you would like to travel. Our team will follow up with regional route ideas and availability—this inquiry is not a reservation or payment.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] font-semibold mb-2">
                          World Region
                        </label>
                        <select
                          value={activeContinent.id}
                          onChange={(e) => {
                            const nextCont = CONTINENTS_DATA[e.target.value];
                            setSelectedContinentId(e.target.value);
                            if (nextCont?.countries[0]) {
                              setSelectedGlobalCountryId(nextCont.countries[0].id);
                            }
                          }}
                          className="w-full bg-white border border-black/15 px-4 py-3 text-sm text-[#1C1B18] rounded-[2px] outline-none focus:border-[#8C4A32]"
                        >
                          {Object.values(CONTINENTS_DATA).map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] font-semibold mb-2">
                          Country / Region
                        </label>
                        <select
                          value={activeGlobalCountry.id}
                          onChange={(e) => {
                            if (e.target.value === "india") {
                              setInquiryScope("india");
                            } else {
                              setSelectedGlobalCountryId(e.target.value);
                            }
                          }}
                          className="w-full bg-white border border-black/15 px-4 py-3 text-sm text-[#1C1B18] rounded-[2px] outline-none focus:border-[#8C4A32]"
                        >
                          {activeContinent.countries.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}{c.id === "india" ? " (Volume I Complete)" : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="bg-white border border-black/10 p-5 rounded-[2px]">
                      <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C4A32] mb-1">
                        {activeContinent.name} · Editorial Preview
                      </p>
                      <h3 className="font-serif-editorial text-2xl text-[#1C1B18] mb-2">
                        {activeGlobalCountry.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5A554E] font-light leading-relaxed mb-3">
                        {activeGlobalCountry.summary}
                      </p>
                      <p className="text-[11px] font-mono text-[#8C827A]">
                        Best Season: {activeGlobalCountry.bestSeason}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                <div>
                  <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] font-normal mb-2">
                    Select Your Expedition Route
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5A554E] font-light">
                    Each itinerary outline is tailored around regional heritage landmarks, local pacing, and your travel preferences.
                  </p>
                </div>

                {/* Itinerary Cards */}
                <div className="space-y-4">
                  {INDIA_ITINERARIES.map((it) => {
                    const isSelected = selectedItinerary.id === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => setSelectedItinerary(it)}
                        className={`w-full text-left p-5 sm:p-6 rounded-[2px] transition-all cursor-pointer border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 ${
                          isSelected
                            ? "bg-white border-2 border-[#8C4A32] shadow-md ring-1 ring-[#8C4A32]/20"
                            : "bg-white/70 hover:bg-white border-black/10 hover:border-black/30 shadow-xs"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <img
                            src={it.image}
                            alt={it.title}
                            className="w-20 h-20 rounded-[2px] object-cover flex-shrink-0 border border-black/10"
                          />
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[9px] uppercase font-mono tracking-widest text-[#8C4A32] font-semibold">
                                {it.duration}
                              </span>
                              {isSelected && (
                                <span className="bg-[#8C4A32] text-white text-[8px] font-mono uppercase px-2 py-0.5 rounded-[1px]">
                                  SELECTED ROUTE
                                </span>
                              )}
                            </div>
                            <h3 className="font-serif-editorial text-xl text-[#1C1B18] font-normal leading-snug">
                              {it.title}
                            </h3>
                            <p className="text-xs text-[#5A554E] font-sans-clean mt-1 font-light">
                              {it.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="text-right sm:border-l sm:border-black/10 sm:pl-6 flex-shrink-0 w-full sm:w-auto">
                          <span className="text-[9px] uppercase font-mono tracking-widest text-[#8C827A] block mb-0.5">
                            INDICATIVE ESTIMATE
                          </span>
                          <span className="text-base font-serif-editorial font-bold text-[#1C1B18]">
                            ${it.pricePerPerson.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-[#8C827A] block">/ traveler</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                  </>
                )}

                {/* Date Window & Party Complement */}
                <div className="bg-white p-6 sm:p-7 border border-black/10 rounded-[2px] shadow-xs space-y-6">
                  <h3 className="font-serif-editorial text-xl text-[#1C1B18] font-normal">
                    Travel window & group size
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-2">
                        When would you like to travel?
                      </label>
                      <select
                        value={travelWindow}
                        onChange={(e) => setTravelWindow(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-black/15 rounded-[2px] px-3.5 py-3 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none cursor-pointer"
                      >
                        <option value="Flexible — to discuss">Flexible — to discuss</option>
                        <option value="January–March 2027">January–March 2027</option>
                        <option value="April–June 2027">April–June 2027</option>
                        <option value="July–September 2027">July–September 2027</option>
                        <option value="October–December 2027">October–December 2027</option>
                        <option value="January–March 2028">January–March 2028</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-2">
                        Party Configuration
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { size: 1, desc: "Solo Traveler" },
                          { size: 2, desc: "2 Travelers (Couple)" },
                          { size: 4, desc: "Private Family (4)" },
                        ].map((p) => (
                          <button
                            key={p.size}
                            type="button"
                            onClick={() => {
                              setPartySize(p.size);
                              setPartyDescription(p.desc);
                            }}
                            className={`py-2.5 px-2 text-center text-xs border rounded-[2px] transition-colors cursor-pointer ${
                              partySize === p.size
                                ? "border-[#8C4A32] bg-[#8C4A32]/10 text-[#8C4A32] font-bold"
                                : "border-black/10 bg-white text-[#5A554E] hover:border-black/30"
                            }`}
                          >
                            {p.desc}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(isGlobalInquiry ? 4 : 2)}
                    className="px-8 py-3.5 bg-[#1C1B18] hover:bg-black text-white text-xs uppercase tracking-[0.22em] font-semibold rounded-[2px] transition-colors cursor-pointer shadow-md"
                  >
                    {isGlobalInquiry ? "Continue to Details →" : "Choose a stay →"}
                  </button>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                STEP 2: PALACE RESIDENCIES & SUITE TIER
            ───────────────────────────────────────────────────────────── */}
            {currentStep === 2 && (
              <div className="space-y-8 animate-fadeIn">
                <div>
                  <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] font-normal mb-2">
                    Choose a stay style
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5A554E] font-light">
                    Choose a property that interests you. We’ll confirm whether it fits your route, dates and budget.
                  </p>
                </div>

                {/* Sanctuary Picker */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {SANCTUARIES.map((s) => {
                    const isSelected = selectedSanctuary.id === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedSanctuary(s)}
                        className={`text-left p-5 rounded-[2px] transition-all cursor-pointer border flex flex-col justify-between ${
                          isSelected
                            ? "bg-white border-2 border-[#8C4A32] shadow-md ring-1 ring-[#8C4A32]/20"
                            : "bg-white/70 hover:bg-white border-black/10 hover:border-black/30 shadow-xs"
                        }`}
                      >
                        <div>
                          <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] mb-4 bg-neutral-900">
                            <img
                              src={s.image}
                              alt={s.name}
                              className="w-full h-full object-cover"
                            />
                            {isSelected && (
                              <div className="absolute top-2 left-2 bg-[#8C4A32] text-white text-[8px] font-mono uppercase px-2 py-0.5 rounded-[1px]">
                                SELECTED ESTATE
                              </div>
                            )}
                          </div>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C827A] block mb-1">
                            {s.location}
                          </span>
                          <h3 className="font-serif-editorial text-xl text-[#1C1B18] font-normal leading-tight mb-2">
                            {s.name}
                          </h3>
                          <p className="text-xs text-[#5A554E] font-sans-clean leading-relaxed font-light line-clamp-2">
                            {s.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Suite Tier Radio */}
                <div className="bg-white p-6 sm:p-7 border border-black/10 rounded-[2px] shadow-xs space-y-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#8C4A32] font-semibold block">
                    SUITE TIER PRIVILEGE
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div
                      onClick={() => setSuiteTierChoice("standard")}
                      className={`p-4 rounded-[2px] border cursor-pointer transition-all ${
                        suiteTierChoice === "standard"
                          ? "border-[#8C4A32] bg-[#8C4A32]/5 ring-1 ring-[#8C4A32]/20"
                          : "border-black/10 hover:border-black/30"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-xs text-[#1C1B18]">
                          {selectedSanctuary.standardTier}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-700 font-semibold uppercase">
                          Standard preference
                        </span>
                      </div>
                      <p className="text-xs text-[#5A554E] font-light">
                        A comfortable room category; final room type and rate are confirmed with availability.
                      </p>
                    </div>

                    <div
                      onClick={() => setSuiteTierChoice("presidential")}
                      className={`p-4 rounded-[2px] border cursor-pointer transition-all ${
                        suiteTierChoice === "presidential"
                          ? "border-[#8C4A32] bg-[#8C4A32]/5 ring-1 ring-[#8C4A32]/20"
                          : "border-black/10 hover:border-black/30"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-xs text-[#1C1B18]">
                          {selectedSanctuary.presidentialTier}
                        </span>
                        <span className="text-[10px] font-mono text-[#8C4A32] font-semibold uppercase">
                          +${selectedSanctuary.presidentialUpgradePerNight}/night
                        </span>
                      </div>
                      <p className="text-xs text-[#5A554E] font-light">
                        A higher room category. Upgrade availability and rate are confirmed after your request.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="px-6 py-3 border border-black/15 text-xs uppercase tracking-wider font-semibold rounded-[2px] cursor-pointer hover:bg-black/5"
                  >
                    ← Back to Blueprint
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="px-8 py-3.5 bg-[#1C1B18] hover:bg-black text-white text-xs uppercase tracking-[0.22em] font-semibold rounded-[2px] transition-colors cursor-pointer shadow-md"
                  >
                    Share experience interests →
                  </button>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                STEP 3: EXPERIENCE INTERESTS
            ───────────────────────────────────────────────────────────── */}
            {currentStep === 3 && (
              <div className="space-y-8 animate-fadeIn">
                <div>
                  <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] font-normal mb-2">
                    What would make the trip special?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5A554E] font-light">
                    Select anything you’d like us to explore. These are preferences, not confirmed inclusions; feasibility and pricing depend on the destination.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {PRIVILEGES_CATALOG.map((priv) => {
                    const isChecked = selectedPrivilegeIds.includes(priv.id);
                    return (
                      <div
                        key={priv.id}
                        onClick={() => {
                          if (!priv.included) togglePrivilege(priv.id);
                        }}
                        className={`p-5 rounded-[2px] border transition-all flex items-start justify-between gap-4 ${
                          priv.included
                            ? "bg-black/[0.02] border-black/10 cursor-default"
                            : isChecked
                            ? "bg-white border-[#8C4A32] shadow-sm cursor-pointer"
                            : "bg-white/70 hover:bg-white border-black/10 hover:border-black/30 cursor-pointer"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            disabled={priv.included}
                            onChange={() => togglePrivilege(priv.id)}
                            className="mt-1 accent-[#8C4A32] rounded-[1px] cursor-pointer"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-serif-editorial text-base font-medium text-[#1C1B18]">
                                {priv.name}
                              </h4>
                              {priv.included && (
                                <span className="bg-[#1C1B18] text-white text-[8px] font-mono uppercase px-2 py-0.5 rounded-[1px]">
                                  INTEREST
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#5A554E] font-sans-clean mt-1 font-light">
                              {priv.description}
                            </p>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <span className="font-mono text-xs font-bold text-[#1C1B18]">
                            {priv.price === 0 ? "To confirm" : `+$${priv.price.toLocaleString()}`}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-3 border border-black/15 text-xs uppercase tracking-wider font-semibold rounded-[2px] cursor-pointer hover:bg-black/5"
                  >
                    ← Back to Palaces
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(4)}
                    className="px-8 py-3.5 bg-[#1C1B18] hover:bg-black text-white text-xs uppercase tracking-[0.22em] font-semibold rounded-[2px] transition-colors cursor-pointer shadow-md"
                  >
                    Add your details →
                  </button>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                STEP 4: YOUR DETAILS
            ───────────────────────────────────────────────────────────── */}
            {currentStep === 4 && (
              <div className="space-y-8 animate-fadeIn">
                <div>
                  <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] font-normal mb-2">
                    Who should we contact?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5A554E] font-light">
                    Share a few details so our team can follow up about your trip request.
                  </p>
                </div>

                <div className="bg-white p-6 sm:p-8 border border-black/10 rounded-[2px] shadow-xs space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                        Title
                      </label>
                      <select
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-black/15 rounded-[2px] p-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none"
                      >
                        <option value="">Optional</option>
                        <option value="Dr.">Dr.</option>
                        <option value="Mr.">Mr.</option>
                        <option value="Ms.">Ms.</option>
                        <option value="Mx.">Mx.</option>
                      </select>
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-[#FAF8F5] border border-black/15 rounded-[2px] p-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                        Email address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-[#FAF8F5] border border-black/15 rounded-[2px] p-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                        Phone (optional)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Include country code if outside India"
                        className="w-full bg-[#FAF8F5] border border-black/15 rounded-[2px] p-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-start-2">
                      <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                        Dietary needs (optional)
                      </label>
                      <input
                        type="text"
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        placeholder="e.g. Pure Vegetarian, Gluten-Free, Jain"
                        className="w-full bg-[#FAF8F5] border border-black/15 rounded-[2px] p-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                      Anything else we should know? (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      placeholder="Preferred pace, interests, accessibility needs, or questions for the ELARA team..."
                      className="w-full bg-[#FAF8F5] border border-black/15 rounded-[2px] p-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Optional Private Invitation Code */}
                  <div className="bg-[#FAF8F5] border border-[#C4A47C]/30 rounded-[2px] p-4 space-y-2.5">
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold">
                      Private Invitation Code (optional)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={invitationCode}
                        onChange={(e) => {
                          setInvitationCode(e.target.value);
                          if (inviteStatus !== "idle") {
                            setInviteStatus("idle");
                            setInviteMessage(null);
                          }
                        }}
                        placeholder="Enter invitation code if shared by ELARA"
                        className="flex-1 bg-white border border-black/15 rounded-[2px] px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleApplyInviteCode}
                        disabled={!invitationCode.trim() || inviteStatus === "checking"}
                        className="px-4 py-2 bg-[#14120E] hover:bg-[#2A241D] text-[#E3C79E] text-[10px] font-mono uppercase tracking-[0.2em] font-semibold rounded-[2px] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {inviteStatus === "checking" ? "Checking…" : "Apply"}
                      </button>
                    </div>
                    {inviteMessage && (
                      <p
                        className={`text-xs ${
                          inviteStatus === "valid" ? "text-emerald-800 font-medium" : "text-[#8C4A32]"
                        }`}
                      >
                        {inviteMessage}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(isGlobalInquiry ? 1 : 3)}
                    className="px-6 py-3 border border-black/15 text-xs uppercase tracking-wider font-semibold rounded-[2px] cursor-pointer hover:bg-black/5"
                  >
                    ← Previous Step
                  </button>
                  <button
                    type="button"
                    disabled={submitting || !fullName.trim() || !email.trim()}
                    onClick={handleFinalSubmit}
                    className="px-8 py-4 bg-[#132229] hover:bg-[#C4A47C] hover:text-[#132229] text-white text-xs uppercase tracking-[0.22em] font-semibold rounded-[2px] transition-all cursor-pointer shadow-md disabled:bg-[#D6D1C7] disabled:text-[#5C5751] disabled:shadow-none disabled:cursor-not-allowed"
                  >
                    {submitting ? "Sending your request…" : "Send trip request →"}
                  </button>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                STEP 5: TRIP REQUEST RECEIPT & JOURNEY PASS
            ───────────────────────────────────────────────────────────── */}
            {currentStep === 5 && submittedInquiry && (
              <div className="space-y-8 animate-fadeIn">
                <div className="bg-white border border-black/10 p-6 sm:p-8 rounded-[3px] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl font-bold border border-emerald-300 flex-shrink-0">
                      ✓
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-[0.25em] text-[#8C4A32] uppercase font-bold block">
                        TRIP REQUEST RECEIVED
                      </span>
                      <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] font-normal">
                        Thank you,{" "}
                        {title
                          ? `${title} ${(fullName.toLowerCase().startsWith(title.toLowerCase())
                              ? fullName.slice(title.length).trim()
                              : fullName
                            ).split(" ")[0]}`
                          : fullName.split(" ")[0]}
                      </h2>
                      <p className="text-xs text-[#5A554E] mt-1 font-light">
                        Your {isGlobalInquiry ? `${activeGlobalCountry.name} regional` : "India"} journey pass is ready below. No payment has been taken.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bespoke Journey Pass */}
                <JourneyPass
                  pass={{
                    referenceCode: submittedInquiry.referenceCode,
                    travelerName: (title && !fullName.toLowerCase().startsWith(title.toLowerCase())
                      ? `${title} ${fullName}`
                      : fullName
                    ).trim(),
                    travelerEmail: email,
                    regionLabel: isGlobalInquiry
                      ? `${activeContinent.name} · ${activeGlobalCountry.name}`
                      : "India · First Complete Collection",
                    itineraryTitle: bookingState.itineraryTitle,
                    duration: bookingState.duration,
                    travelWindow,
                    partyDescription,
                    sanctuaryName: isGlobalInquiry ? bookingState.sanctuaryName : selectedSanctuary.name,
                    suiteTier: isGlobalInquiry ? undefined : bookingState.suiteTier,
                    privileges: bookingState.selectedPrivileges.map((p) => p.name),
                    totalInvestment: submittedInquiry.totalInvestment,
                    isGlobalInquiry,
                    isInvitedGuest: submittedInquiry.isInvitedGuest,
                    statusLabel: "In review · No payment taken",
                  }}
                />

                {/* Email Delivery Banner */}
                <div className="p-4 rounded-[2px] border text-xs leading-relaxed space-y-2 bg-white border-black/10">
                  <div className="flex items-center gap-2">
                    <span className="text-base">✉️</span>
                    <strong className="text-[#1C1B18]">
                      {emailMode === "smtp"
                        ? `Pass & request receipt sent to ${email}`
                        : emailMode === "ethereal"
                        ? `Request receipt preview prepared for ${email}`
                        : `Request recorded for ${email}`}
                    </strong>
                  </div>
                  {emailPreviewUrl && (
                    <div className="pt-1">
                      <a
                        href={emailPreviewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8C4A32] hover:text-[#E06D44] underline font-semibold"
                      >
                        <span>View email preview</span>
                        <span>↗</span>
                      </a>
                    </div>
                  )}
                  {emailMode !== "smtp" && (
                    <p className="text-[10px] text-[#8C827A] pt-1 border-t border-black/5">
                      Email delivery is in preview mode until a mail provider is configured. You can print or download your pass above right away.
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {isAuthenticated && (
                    <Link
                      to="/profile"
                      className="px-5 py-3.5 bg-[#1C1B18] hover:bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-[2px] transition-colors text-center"
                    >
                      View in My Trip Requests →
                    </Link>
                  )}
                  <Link
                    to={isGlobalInquiry ? `/continent/${activeContinent.id}` : "/country/india"}
                    className="px-5 py-3.5 border border-black/20 hover:border-black text-xs uppercase tracking-[0.2em] font-semibold text-[#1C1B18] rounded-[2px] transition-colors text-center"
                  >
                    {isGlobalInquiry ? `Return to ${activeContinent.name}` : "Return to India Atlas"}
                  </Link>
                </div>
              </div>
            )}

            {currentStep === 4 && submissionError && (
              <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 p-4 rounded-[2px]">
                {submissionError}
              </p>
            )}

          </div>

          {/* Sticky Summary Sidebar (Right ~34%) */}
          <div className="w-full lg:w-[34%]">
            <BookingSummarySidebar
              booking={bookingState}
              currentStep={currentStep}
              totalNights={selectedItinerary.totalNights}
              isGlobalInquiry={isGlobalInquiry}
            />
          </div>

        </div>

      </div>

    </div>
  );
};

export default BookingPage;
