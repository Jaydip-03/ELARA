import React from "react";

export interface BookingState {
  itineraryId: string;
  itineraryTitle: string;
  duration: string;
  thumbnail: string;
  travelWindow: string;
  partySize: number;
  partyDescription: string;
  sanctuaryId: string;
  sanctuaryName: string;
  suiteTier: string;
  suitePricePerNight: number;
  selectedPrivileges: Array<{ id: string; name: string; price: number }>;
  basePricePerPerson: number;
}

interface BookingSummarySidebarProps {
  booking: BookingState;
  currentStep: number;
  totalNights?: number;
  isGlobalInquiry?: boolean;
}

export const BookingSummarySidebar: React.FC<BookingSummarySidebarProps> = ({
  booking,
  currentStep,
  totalNights = 10,
  isGlobalInquiry = false,
}) => {
  const baseTotal = booking.basePricePerPerson * booking.partySize;
  const suiteUpgradeTotal = booking.suitePricePerNight * totalNights;
  const privilegesTotal = booking.selectedPrivileges.reduce((acc, p) => acc + p.price, 0);
  const totalInvestment = baseTotal + suiteUpgradeTotal + privilegesTotal;

  return (
    <aside className="bg-[#14120E] text-white border border-[#C4A47C]/30 rounded-[3px] p-6 sm:p-7 shadow-2xl sticky top-28 space-y-6">
      {/* Masthead */}
      <div className="border-b border-white/10 pb-4">
        <div className="flex items-center justify-between gap-3 mb-1">
          <span className="text-[10px] font-mono tracking-[0.22em] text-[#C4A47C] uppercase font-semibold">
            {isGlobalInquiry ? "REGIONAL INQUIRY" : "INDIA JOURNEY ESTIMATE"}
          </span>
          <span className="text-[9px] font-mono bg-white/10 text-white px-2 py-0.5 rounded-[1px] shrink-0">
            STEP 0{isGlobalInquiry ? (currentStep === 4 ? 2 : currentStep === 5 ? 3 : 1) : currentStep} / 0{isGlobalInquiry ? 3 : 5}
          </span>
        </div>
        <h3 className="font-serif-editorial text-xl text-white font-normal leading-snug">
          {booking.itineraryTitle}
        </h3>
        <span className="text-xs text-[#8C827A] font-mono block mt-1">
          {booking.duration} · {booking.travelWindow}
        </span>
      </div>

      {/* Itinerary Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] border border-white/10 bg-black/50">
        <img
          src={booking.thumbnail}
          alt={booking.itineraryTitle}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-xs px-2.5 py-0.5 text-[9px] font-mono text-[#C4A47C] uppercase">
          {booking.partyDescription}
        </div>
      </div>

      {/* Itemized Calculations */}
      <div className="space-y-3 text-xs font-sans-clean border-b border-white/10 pb-5">
        <div className="flex items-center justify-between text-white/80">
          <span>
            {isGlobalInquiry ? "Regional Pacing" : "Expedition Base"} ({booking.partySize} {booking.partySize === 1 ? "Traveler" : "Travelers"})
          </span>
          <span className="font-mono text-white font-semibold">
            {isGlobalInquiry ? "Custom" : `$${baseTotal.toLocaleString()}`}
          </span>
        </div>

        <div className="flex items-start justify-between text-white/80">
          <div>
            <span className="block">{booking.sanctuaryName}</span>
            <span className="text-[10px] text-[#C4A47C] font-mono">
              Tier: {booking.suiteTier}
            </span>
          </div>
          <span className="font-mono text-white font-semibold">
            {suiteUpgradeTotal > 0 ? `+$${suiteUpgradeTotal.toLocaleString()}` : "Rate to confirm"}
          </span>
        </div>

        {booking.selectedPrivileges.length > 0 && (
          <div className="pt-2 border-t border-white/5 space-y-1.5">
            <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C827A] block">
              Curatorial Privileges ({booking.selectedPrivileges.length})
            </span>
            {booking.selectedPrivileges.map((p) => (
              <div key={p.id} className="flex items-center justify-between text-[11px] text-white/70">
                <span className="truncate pr-2">• {p.name}</span>
                <span className="font-mono text-white font-medium flex-shrink-0">
                  {p.price > 0 ? `+$${p.price.toLocaleString()}` : "To confirm"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Grand Totals */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase font-mono tracking-wider text-[#C4A47C] font-semibold">
            {isGlobalInquiry ? "Estimate:" : "Indicative trip estimate:"}
          </span>
          {isGlobalInquiry ? (
            <span className="font-serif-editorial text-lg text-white">
              Custom Quote
            </span>
          ) : (
            <span className="font-serif-editorial text-2xl font-bold text-white">
              ${totalInvestment.toLocaleString()} <span className="text-xs font-mono font-normal text-white/50">USD</span>
            </span>
          )}
        </div>
        <p className="rounded-[2px] border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-white/65">
          This is a planning estimate. Sending a request does not confirm availability or take payment.
        </p>
      </div>

      {/* Trust & Guarantee Pill */}
      <div className="pt-2 border-t border-white/10 space-y-1.5 text-[10px] text-white/60 font-sans-clean">
        <div className="flex items-center gap-2">
          <span className="text-[#C4A47C]">✓</span>
          <span>Dates and availability checked after review</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#C4A47C]">✓</span>
          <span>No payment is taken with this request</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#C4A47C]">✓</span>
          <span>Trip details can be refined with ELARA</span>
        </div>
      </div>
    </aside>
  );
};

export default BookingSummarySidebar;
