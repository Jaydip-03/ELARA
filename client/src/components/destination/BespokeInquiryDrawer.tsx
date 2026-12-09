import React, { useState, useEffect } from "react";

export interface InquiryContext {
  title: string;
  type: "destination" | "stay" | "privilege" | "landmark";
  subtitle?: string;
  price?: string;
  destinationName: string;
}

interface BespokeInquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  context: InquiryContext | null;
}

export const BespokeInquiryDrawer: React.FC<BespokeInquiryDrawerProps> = ({
  isOpen,
  onClose,
  context,
}) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelMonth, setTravelMonth] = useState("November 2026");
  const [partySize, setPartySize] = useState("2 Travelers (Couple / Companions)");
  const [selectedPrivileges, setSelectedPrivileges] = useState<string[]>([
    "Historical & Architectural Context",
  ]);
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      // Reset submission state shortly after closing
      const t = setTimeout(() => setIsSubmitted(false), 400);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const togglePrivilege = (item: string) => {
    setSelectedPrivileges((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const getBadgeLabel = () => {
    if (!context) return "BESPOKE EXPEDITION BLUEPRINT";
    switch (context.type) {
      case "stay":
        return `HERITAGE STAY INQUIRY · ${context.destinationName.toUpperCase()}`;
      case "privilege":
        return `EXPERIENCE INQUIRY · ${context.destinationName.toUpperCase()}`;
      case "landmark":
        return `LANDMARK ITINERARY INQUIRY · ${context.destinationName.toUpperCase()}`;
      default:
        return `BESPOKE JOURNEY INQUIRY · ${context.destinationName.toUpperCase()}`;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-[#FAF8F5] text-[#1C1B18] rounded-[3px] shadow-2xl overflow-hidden border border-black/10 max-h-[92vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-[#14120E] text-white p-6 sm:p-7 flex items-start justify-between border-b border-[#C4A47C]/30 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E06D44]" />
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#C4A47C] font-semibold">
                {getBadgeLabel()}
              </span>
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-normal leading-snug text-[#FAF8F5]">
              {context?.title || "Curated Sovereign Expedition"}
            </h2>
            {context?.price && (
              <span className="text-xs font-mono text-[#E06D44] font-medium block mt-1">
                Indicative: {context.price}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-white/60 hover:text-white text-2xl font-light leading-none p-1 cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {isSubmitted ? (
            <div className="text-center py-10 px-4 space-y-5 animate-fadeIn">
              <div className="w-16 h-16 bg-[#C4A47C]/20 border border-[#C4A47C] text-[#8C4A32] rounded-full flex items-center justify-center mx-auto text-2xl">
                ✓
              </div>
              <h3 className="font-serif-editorial text-3xl font-normal text-[#1C1B18]">
                Journey Request Recorded
              </h3>
              <p className="text-xs sm:text-sm text-[#5A554E] font-sans-clean leading-relaxed max-w-lg mx-auto font-light">
                Thank you, <strong className="text-[#1C1B18] font-medium">{fullName || "Traveler"}</strong>. Your prototype inquiry regarding{" "}
                <strong className="text-[#8C4A32] font-medium">{context?.title}</strong> has been logged locally.
              </p>
              <div className="bg-white p-4 rounded-[2px] border border-black/10 inline-block font-mono text-xs text-[#8C827A]">
                INQUIRY REFERENCE: <span className="text-[#1C1B18] font-bold">ELR-IND#{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>
              <p className="text-xs text-[#8C827A] font-sans-clean">
                Note: This is a local prototype preview. Availability, routing, and accommodation details for <strong className="text-[#1C1B18]">{email || "your inquiry"}</strong> are not automatically booked.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-8 py-3 bg-[#1C1B18] hover:bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-[2px] transition-colors cursor-pointer"
                >
                  Return to Destination
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="text-xs sm:text-[13px] text-[#5A554E] font-sans-clean leading-relaxed font-light">
                All ELARA itineraries are shaped as concept trip inquiries around historical landmarks, regional landscapes, and your preferred pace. Availability and arrangements are subject to confirmation.
              </p>

              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                    Primary Traveler Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Lord Alistair Vance"
                    className="w-full bg-white border border-black/15 rounded-[2px] px-3.5 py-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                    Confidential Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. vance@privateoffice.com"
                    className="w-full bg-white border border-black/15 rounded-[2px] px-3.5 py-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                    Mobile / WhatsApp Contact
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 7911 123456 / +1 (555) 019-2831"
                    className="w-full bg-white border border-black/15 rounded-[2px] px-3.5 py-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                    Target Travel Window
                  </label>
                  <select
                    value={travelMonth}
                    onChange={(e) => setTravelMonth(e.target.value)}
                    className="w-full bg-white border border-black/15 rounded-[2px] px-3.5 py-2.5 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="October 2026">October 2026 (Post-Monsoon Verdant)</option>
                    <option value="November 2026">November 2026 (Crisp Blue Skies)</option>
                    <option value="December 2026">December 2026 (Festive Winter Window)</option>
                    <option value="January 2027">January 2027 (Peak Heritage Season)</option>
                    <option value="February 2027">February 2027 (Mild Spring)</option>
                    <option value="March 2027">March 2027 (Late Winter)</option>
                    <option value="Custom Dates">Custom / Flexible Dates</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                  Party Configuration
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    "Solo Traveler",
                    "2 Travelers (Couple)",
                    "Private Family (3-6)",
                  ].map((party) => (
                    <button
                      key={party}
                      type="button"
                      onClick={() => setPartySize(party)}
                      className={`px-3 py-2 text-xs text-center border rounded-[2px] transition-colors cursor-pointer ${
                        partySize === party
                          ? "border-[#8C4A32] bg-[#8C4A32]/10 text-[#8C4A32] font-semibold"
                          : "border-black/10 bg-white text-[#5A554E] hover:border-black/30"
                      }`}
                    >
                      {party}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bespoke Privileges Request */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-2">
                  Archival Privileges & Clearances Desired
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#3D3A34]">
                  {[
                    "Historical & Architectural Context",
                    "Early-Morning Monument Timing (Subject to Availability)",
                    "Regional Craft & Cultural Visits",
                    "Overland Vehicle or Backwater Boat Options",
                    "Heritage Estate & Palace Stay Options",
                    "Ayurvedic & Wellness Focus",
                  ].map((priv) => {
                    const isChecked = selectedPrivileges.includes(priv);
                    return (
                      <label
                        key={priv}
                        className={`flex items-center gap-2.5 p-2.5 border rounded-[2px] cursor-pointer transition-colors ${
                          isChecked
                            ? "bg-white border-[#C4A47C] text-[#1C1B18]"
                            : "bg-black/[0.02] border-black/10 text-[#736B63]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => togglePrivilege(priv)}
                          className="accent-[#8C4A32] rounded-[1px]"
                        />
                        <span className="text-[11px] leading-tight font-medium">
                          {priv}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-widest text-[#8C827A] font-semibold mb-1">
                  Trip Notes &amp; Preferences
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Architectural interests, preferred pacing, stay preferences, or dietary notes..."
                  className="w-full bg-white border border-black/15 rounded-[2px] p-3 text-xs text-[#1C1B18] focus:border-[#C4A47C] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[10px] font-mono text-[#8C827A] uppercase tracking-wider text-center sm:text-left">
                  Prototype Inquiry · Availability Confirmed After Review
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#E06D44] hover:bg-[#C95932] text-white text-xs uppercase tracking-[0.22em] font-semibold rounded-[2px] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  Send Journey Inquiry →
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BespokeInquiryDrawer;
