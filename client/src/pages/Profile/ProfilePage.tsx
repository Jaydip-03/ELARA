import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { apiUrl } from "../../config/api";
import { JourneyPass } from "../../components/booking/JourneyPass";

export interface BookedExpedition {
  _id: string;
  referenceCode: string;
  countryId: string;
  destinationId: string;
  itineraryTitle: string;
  duration: string;
  travelWindow: string;
  partySize: number;
  partyDescription: string;
  sanctuaryName: string;
  suiteTier: string;
  privileges: string[];
  leadTraveler: {
    name: string;
    email: string;
    phone?: string;
    title?: string;
    passportCountry?: string;
    dietaryPreferences?: string;
    specialNotes?: string;
  };
  financials: {
    basePrice: number;
    suiteUpgrade: number;
    addOnsPrice: number;
    totalInvestment: number;
    depositPaid: number;
    balanceDue: number;
  };
  status: string;
  isInvitedGuest?: boolean;
  createdAt: string;
}

const DESTINATION_IMAGE_MAP: Record<string, string> = {
  "maratha-citadels": "/images/destinations/maratha_landmark_raigad.jpg",
  "rajasthan-grandeur": "/images/destinations/rajasthan_hero.jpg",
  "kerala-backwaters": "/images/destinations/kerala_hero.jpg",
  "tamil-nadu-temples": "/images/destinations/tamil_nadu_hero.jpg",
  "ladakh-monasteries": "/images/destinations/ladakh_hero.jpg",
  "varanasi-ganges": "/images/destinations/varanasi_hero.jpg",
  "india": "/images/destinations/maratha_hero.jpg",
};

export const ProfilePage: React.FC = () => {
  const { user, token, isAuthenticated, openAuthModal, logout, updateUser } = useAuth();

  const [bookings, setBookings] = useState<BookedExpedition[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "custodian_review" | "confirmed">("all");
  const [selectedPassBooking, setSelectedPassBooking] = useState<BookedExpedition | null>(null);

  // Edit Preferences Form State
  const [isEditingPreferences, setIsEditingPreferences] = useState(false);
  const [phone, setPhone] = useState(user?.phone || "");
  const [passportCountry, setPassportCountry] = useState(user?.passportCountry || "");
  const [dietaryPreferences, setDietaryPreferences] = useState(user?.dietaryPreferences || "");
  const [savingPreferences, setSavingPreferences] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [preferencesError, setPreferencesError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Sync state with user
  useEffect(() => {
    if (user) {
      setPhone(user.phone || "");
      setPassportCountry(user.passportCountry || "");
      setDietaryPreferences(user.dietaryPreferences || "");
    }
  }, [user]);

  // Fetch Bookings from API
  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      try {
        if (token) {
          const res = await fetch(apiUrl("/api/bookings/user/my-bookings"), {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            setBookings(data.data);
            return;
          }
        }

      } catch (err) {
        console.warn("Could not fetch user bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [token, user]);

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPreferences(true);
    setSavedSuccess(false);
    setPreferencesError(null);

    try {
      if (!token) throw new Error("Sign in again to save your travel preferences.");
      const res = await fetch(apiUrl("/api/auth/me"), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ phone, passportCountry, dietaryPreferences }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Could not save your preferences.");
      updateUser(data.user);

      setSavedSuccess(true);
      setTimeout(() => {
        setIsEditingPreferences(false);
        setSavedSuccess(false);
      }, 1200);
    } catch (error) {
      setPreferencesError(error instanceof Error ? error.message : "Could not save your preferences.");
    } finally {
      setSavingPreferences(false);
    }
  };

  const filteredBookings = bookings.filter((bk) => activeTab === "all" || bk.status === activeTab);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean pt-28 sm:pt-36 pb-28 px-6 md:px-12 selection:bg-[#C4A47C]/30">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* 1. PATRON IDENTIFICATION MASTHEAD */}
        <section className="bg-[#14120E] text-[#FAF8F5] p-8 sm:p-12 rounded-[3px] border border-[#C4A47C]/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-[#C4A47C]/10 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#2A241D] to-[#12100D] border-2 border-[#C4A47C] flex items-center justify-center shadow-inner flex-shrink-0">
                <span className="font-serif-editorial text-2xl sm:text-3xl text-[#C4A47C] tracking-widest font-light">
                  {user?.name
                    ? user.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()
                    : "EL"}
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-[9px] font-mono uppercase tracking-[0.28em] text-[#C4A47C] bg-[#C4A47C]/15 px-3 py-1 rounded-[2px] border border-[#C4A47C]/30 font-semibold">
                    {user?.membershipTier && !user.membershipTier.toLowerCase().includes("patron")
                      ? user.membershipTier
                      : "ELARA TRAVELER"}
                  </span>
                  <span className="text-[10px] font-mono text-[#8C827A] tracking-wider">
                    YOUR ELARA ACCOUNT
                  </span>
                </div>

                <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#FAF8F5] font-normal leading-tight">
                  {user
                    ? user.title && !user.name.toLowerCase().startsWith(user.title.toLowerCase())
                      ? `${user.title} ${user.name}`
                      : user.name
                    : "Your travel account"}
                </h1>

                <p className="text-xs sm:text-sm text-[#A8A096] font-light mt-1">
                  {user?.email || "Sign in to view your requests"}{phone ? ` · ${phone}` : ""}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsEditingPreferences((p) => !p)}
                    className="px-5 py-3 border border-[#C4A47C]/40 hover:border-[#C4A47C] text-xs uppercase tracking-[0.18em] font-semibold text-[#C4A47C] hover:text-[#FAF8F5] transition-all rounded-[2px] cursor-pointer"
                  >
                    {isEditingPreferences ? "Close preferences" : "Edit preferences"}
                  </button>
                  <Link
                    to="/book"
                    className="px-6 py-3 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs uppercase tracking-[0.2em] font-bold transition-all rounded-[2px] shadow-sm flex items-center gap-2"
                  >
                    <span>Plan a Journey</span>
                    <span>→</span>
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="px-4 py-3 text-xs uppercase tracking-[0.16em] text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuthModal("login")}
                  className="px-6 py-3 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs uppercase tracking-[0.2em] font-bold transition-all rounded-[2px] cursor-pointer"
                >
                  Sign in to your account
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 mt-8 border-t border-white/10 text-center sm:text-left">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C827A] block">
                Trip requests
              </span>
              <span className="font-serif-editorial text-2xl text-[#FAF8F5]">
                {bookings.length}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C827A] block">
                Reviewed requests
              </span>
              <span className="font-serif-editorial text-2xl text-[#C4A47C]">
                {bookings.filter((b) => b.status === "confirmed").length}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C827A] block">
                Saved interests
              </span>
              <span className="font-serif-editorial text-2xl text-[#FAF8F5]">
                {bookings.reduce((acc, b) => acc + (b.privileges?.length || 0), 0)}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C827A] block">
                Request status
              </span>
              <span className="font-serif-editorial text-2xl text-emerald-400">
                {bookings.some((b) => b.status === "custodian_review") ? "In review" : "—"}
              </span>
            </div>
          </div>
        </section>

        {/* 2. OPTIONAL: EDIT PREFERENCES DRAWER / PANEL */}
        {isEditingPreferences && (
          <section className="bg-white p-6 sm:p-8 rounded-[2px] border border-black/10 shadow-md animate-fadeIn">
            <h3 className="font-serif-editorial text-2xl text-[#1C1B18] font-normal mb-1">
              Travel preferences
            </h3>
            <p className="text-xs text-[#736B63] mb-6">
              Save contact and travel details to make future trip requests easier.
            </p>

            <form onSubmit={handleSavePreferences} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#8C827A] mb-2 font-semibold">
                  Phone
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Include country code if needed"
                  className="w-full bg-[#FAF8F5] border border-black/15 p-3 text-xs text-[#1C1B18] rounded-[2px] focus:outline-none focus:border-[#C4A47C]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#8C827A] mb-2 font-semibold">
                  Passport country (optional)
                </label>
                <input
                  type="text"
                  value={passportCountry}
                  onChange={(e) => setPassportCountry(e.target.value)}
                  placeholder="United Kingdom"
                  className="w-full bg-[#FAF8F5] border border-black/15 p-3 text-xs text-[#1C1B18] rounded-[2px] focus:outline-none focus:border-[#C4A47C]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#8C827A] mb-2 font-semibold">
                  Dietary needs (optional)
                </label>
                <input
                  type="text"
                  value={dietaryPreferences}
                  onChange={(e) => setDietaryPreferences(e.target.value)}
                  placeholder="Vegetarian royal banqueting"
                  className="w-full bg-[#FAF8F5] border border-black/15 p-3 text-xs text-[#1C1B18] rounded-[2px] focus:outline-none focus:border-[#C4A47C]"
                />
              </div>

              <div className="sm:col-span-3 flex items-center justify-end gap-3 pt-2">
                {preferencesError && <span role="alert" className="mr-auto text-xs text-red-700">{preferencesError}</span>}
                {savedSuccess && (
                  <span className="text-xs font-mono text-emerald-600 font-semibold">
                    ✓ Preferences saved
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setIsEditingPreferences(false)}
                  className="px-5 py-2.5 text-xs uppercase tracking-wider text-[#5C5751] hover:text-[#1C1B18]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPreferences}
                  className="px-6 py-2.5 bg-[#E06D44] hover:bg-[#C95932] text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-[2px] transition-colors"
                >
                  {savingPreferences ? "Saving..." : "Save Preferences"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* 3. CURRENT & RECENT BOOKED DESTINATIONS ARCHIVE */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/10 pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#8C4A32] font-semibold block mb-1">
                YOUR TRIP REQUESTS
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#1C1B18] font-normal">
                Trip requests
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {(["all", "custodian_review", "confirmed"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-[10px] font-mono uppercase tracking-widest rounded-[2px] transition-all cursor-pointer ${
                    activeTab === tab
                      ? "bg-[#1C1B18] text-[#FAF8F5] shadow-xs"
                      : "bg-white text-[#736B63] hover:text-[#1C1B18] border border-black/10"
                  }`}
                >
                  {tab === "all" ? "All requests" : tab === "custodian_review" ? "In review" : "Reviewed"}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="p-16 text-center bg-white rounded-[2px] border border-black/10">
              <span className="inline-block animate-spin text-2xl text-[#C4A47C] mb-3">⟳</span>
              <p className="text-xs font-mono uppercase tracking-widest text-[#8C827A]">
                Loading your trip requests…
              </p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="p-16 sm:p-20 text-center bg-white rounded-[2px] border border-black/10 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-black/10 flex items-center justify-center mx-auto text-[#C4A47C] text-lg font-serif">
                ✦
              </div>
              <h3 className="font-serif-editorial text-2xl text-[#1C1B18] font-normal">
                No trip requests yet
              </h3>
              <p className="text-xs sm:text-sm text-[#736B63] max-w-md mx-auto leading-relaxed">
                Your trip requests will appear here after you send one. Explore India’s first complete collection to start planning.
              </p>
              <div className="pt-2">
                <Link
                  to="/country/india"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs uppercase tracking-[0.2em] font-bold rounded-[2px] shadow-sm transition-colors"
                >
                  <span>Explore India Atlas</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredBookings.map((booking) => {
                const destinationImage =
                  DESTINATION_IMAGE_MAP[booking.destinationId] ||
                  DESTINATION_IMAGE_MAP[booking.countryId] ||
                  "/images/destinations/maratha_landmark_raigad.jpg";

                return (
                  <article
                    key={booking._id || booking.referenceCode}
                    className="group bg-white rounded-[3px] border border-black/10 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col lg:flex-row items-stretch"
                  >
                    <div className="lg:w-80 relative overflow-hidden bg-neutral-950 flex-shrink-0 min-h-[240px]">
                      <img
                        src={destinationImage}
                        alt={booking.itineraryTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent lg:hidden" />
                      
                      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                        <span className="bg-[#14120E]/90 text-[#C4A47C] border border-[#C4A47C]/40 text-[9px] font-mono uppercase tracking-[0.22em] font-bold px-2.5 py-1 rounded-[2px] shadow-md backdrop-blur-xs">
                          {booking.status === "custodian_review" ? "In review" : booking.status}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 z-10 text-white lg:hidden">
                        <span className="text-[10px] font-mono tracking-widest text-[#C4A47C] block">
                          REF: {booking.referenceCode}
                        </span>
                        <h4 className="font-serif-editorial text-lg font-normal truncate">
                          {booking.itineraryTitle}
                        </h4>
                      </div>
                    </div>

                    <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/5 pb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-mono uppercase tracking-widest text-[#8C4A32] font-bold">
                              {booking.referenceCode}
                            </span>
                            <span className="text-black/20">•</span>
                            <span className="text-xs text-[#736B63]">
                              Requested: {new Date(booking.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {booking.isInvitedGuest && (
                              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C4A32] bg-[#C4A47C]/20 border border-[#C4A47C]/40 px-2.5 py-0.5 rounded-[2px] font-semibold">
                                Invited Guest
                              </span>
                            )}
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#736B63] bg-[#FAF8F5] border border-black/10 px-2.5 py-0.5 rounded-[2px] font-semibold">
                              No payment taken
                            </span>
                          </div>
                        </div>

                        <div className="mt-4">
                          <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#1C1B18] font-normal group-hover:text-[#8C4A32] transition-colors">
                            {booking.itineraryTitle}
                          </h3>
                          <p className="text-xs text-[#736B63] font-mono uppercase tracking-wider mt-1">
                            {booking.duration} · Preferred window: <strong className="text-[#1C1B18]">{booking.travelWindow}</strong>
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 p-4 bg-[#FAF8F5] border border-black/5 rounded-[2px]">
                          <div>
                            <span className="text-[9px] font-mono uppercase tracking-widest text-[#8C827A] block">
                              PREFERRED STAY
                            </span>
                            <p className="text-xs font-medium text-[#1C1B18] mt-0.5 truncate">
                              {booking.sanctuaryName}
                            </p>
                            <p className="text-[11px] text-[#C4A47C] font-semibold">
                              {booking.suiteTier}
                            </p>
                          </div>

                          <div>
                            <span className="text-[9px] font-mono uppercase tracking-widest text-[#8C827A] block">
                              CONTACT
                            </span>
                            <p className="text-xs font-medium text-[#1C1B18] mt-0.5">
                              {booking.leadTraveler.title &&
                              !booking.leadTraveler.name
                                .toLowerCase()
                                .startsWith(booking.leadTraveler.title.toLowerCase())
                                ? `${booking.leadTraveler.title} `
                                : ""}
                              {booking.leadTraveler.name}
                            </p>
                            <p className="text-[11px] text-[#736B63] truncate">
                              {booking.partyDescription || `${booking.partySize} Guests`} · {booking.leadTraveler.email}
                            </p>
                          </div>
                        </div>

                        {booking.privileges && booking.privileges.length > 0 && (
                          <div className="mt-4">
                            <span className="text-[9px] font-mono uppercase tracking-widest text-[#8C827A] block mb-2">
                              EXPERIENCE INTERESTS
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {booking.privileges.map((priv, pIdx) => (
                                <span
                                  key={pIdx}
                                  className="text-[10px] font-sans-clean bg-white border border-black/10 text-[#4A453F] px-2.5 py-1 rounded-[2px] shadow-2xs"
                                >
                                  {priv}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <div>
                            <span className="text-[9px] font-mono uppercase tracking-widest text-[#8C827A] block">
                              INDICATIVE ESTIMATE
                            </span>
                            <span className="font-mono text-base font-bold text-[#1C1B18]">
                              ${(booking.financials?.totalInvestment || 0).toLocaleString()} USD
                            </span>
                          </div>
                          <span className="text-black/20">|</span>
                          <div>
                            <span className="text-[9px] font-mono uppercase tracking-widest text-[#E06D44] block">
                              PAYMENT
                            </span>
                            <span className="font-mono text-xs font-semibold text-[#736B63]">No payment taken</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedPassBooking(booking)}
                            className="px-4 py-2.5 bg-[#14120E] hover:bg-[#2A241D] text-[#E3C79E] border border-[#C4A47C]/40 text-xs uppercase tracking-[0.16em] font-semibold rounded-[2px] transition-colors cursor-pointer"
                          >
                            View Journey Pass
                          </button>
                          <Link
                            to={booking.destinationId ? `/destination/${booking.destinationId}` : `/country/${booking.countryId || "india"}`}
                            className="px-4 py-2.5 border border-black/15 hover:border-black text-xs uppercase tracking-[0.16em] text-[#1C1B18] rounded-[2px] transition-colors"
                          >
                            {booking.countryId && booking.countryId !== "india" ? "View regional atlas →" : "View India atlas →"}
                          </Link>
                        </div>
                      </div>

                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

      </div>

      {selectedPassBooking && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Journey Pass ${selectedPassBooking.referenceCode}`}
          onClick={() => setSelectedPassBooking(null)}
        >
          <div
            className="w-full max-w-3xl my-auto space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[#FAF8F5]">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C4A47C]">
                ELARA JOURNEY PASS
              </span>
              <button
                type="button"
                onClick={() => setSelectedPassBooking(null)}
                className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider border border-white/20 hover:border-white rounded-[2px] cursor-pointer"
              >
                Close ✕
              </button>
            </div>
            <JourneyPass
              pass={{
                referenceCode: selectedPassBooking.referenceCode,
                travelerName: `${
                  selectedPassBooking.leadTraveler.title &&
                  !selectedPassBooking.leadTraveler.name
                    .toLowerCase()
                    .startsWith(selectedPassBooking.leadTraveler.title.toLowerCase())
                    ? `${selectedPassBooking.leadTraveler.title} `
                    : ""
                }${selectedPassBooking.leadTraveler.name}`.trim(),
                travelerEmail: selectedPassBooking.leadTraveler.email,
                regionLabel: selectedPassBooking.countryId
                  ? selectedPassBooking.countryId.toUpperCase()
                  : "INDIA · FIRST COMPLETE COLLECTION",
                itineraryTitle: selectedPassBooking.itineraryTitle,
                duration: selectedPassBooking.duration,
                travelWindow: selectedPassBooking.travelWindow,
                partyDescription:
                  selectedPassBooking.partyDescription || `${selectedPassBooking.partySize} Travelers`,
                sanctuaryName: selectedPassBooking.sanctuaryName,
                suiteTier: selectedPassBooking.suiteTier,
                privileges: selectedPassBooking.privileges,
                totalInvestment: selectedPassBooking.financials?.totalInvestment || 0,
                isInvitedGuest: selectedPassBooking.isInvitedGuest,
                statusLabel:
                  selectedPassBooking.status === "custodian_review"
                    ? "In review · No payment taken"
                    : `${selectedPassBooking.status} · No payment taken`,
                issuedDate: new Date(selectedPassBooking.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }),
              }}
            />
          </div>
        </div>
      )}

    </div>
  );
};

export default ProfilePage;
