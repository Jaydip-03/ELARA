import React from "react";

export interface JourneyPassData {
  referenceCode: string;
  travelerName: string;
  travelerEmail: string;
  regionLabel: string;
  itineraryTitle: string;
  duration: string;
  travelWindow: string;
  partyDescription: string;
  sanctuaryName: string;
  suiteTier?: string;
  privileges?: string[];
  totalInvestment: number;
  isGlobalInquiry?: boolean;
  isInvitedGuest?: boolean;
  statusLabel?: string;
  issuedDate?: string;
}

interface JourneyPassProps {
  pass: JourneyPassData;
  showActions?: boolean;
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] || char);

const buildPrintablePassHtml = (pass: JourneyPassData): string => {
  const issued =
    pass.issuedDate ||
    new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  const estimateText = pass.isInvitedGuest
    ? "Complimentary · By Invitation"
    : pass.isGlobalInquiry || pass.totalInvestment <= 0
    ? "Custom Quote"
    : `$${pass.totalInvestment.toLocaleString()} USD`;
  const estimateSubtext = pass.isInvitedGuest
    ? "Invited guest · Subject to review"
    : "Planning estimate · No payment taken";
  const statusPillText = pass.isInvitedGuest
    ? "Invited Guest · In review"
    : pass.statusLabel || "In Review · No Payment Taken";
  const stayText = pass.suiteTier
    ? `${pass.sanctuaryName} · ${pass.suiteTier}`
    : pass.sanctuaryName;
  const privileges = (pass.privileges || []).filter(Boolean);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>ELARA Journey Pass · ${escapeHtml(pass.referenceCode)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      margin: 0;
      padding: 32px 16px;
      background: #F4EFE6;
      color: #1C1B18;
      font-family: Georgia, "Times New Roman", serif;
    }
    .pass-wrap {
      max-width: 720px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid rgba(196, 164, 124, 0.45);
      box-shadow: 0 24px 60px rgba(20, 18, 14, 0.14);
    }
    .masthead {
      background: #14120E;
      color: #FAF8F5;
      padding: 28px 34px 26px;
      border-bottom: 1px solid rgba(196, 164, 124, 0.35);
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }
    .eyebrow {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: #C4A47C;
      margin: 0 0 8px;
    }
    .brand {
      font-size: 22px;
      letter-spacing: 0.32em;
      font-weight: 400;
      margin: 0;
    }
    .status-pill {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #C4A47C;
      border: 1px solid rgba(196, 164, 124, 0.5);
      background: rgba(196, 164, 124, 0.12);
      padding: 6px 12px;
      white-space: nowrap;
    }
    .hero-band {
      background: #1C1914;
      color: #FAF8F5;
      padding: 24px 34px 28px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
    }
    .journey-title {
      font-size: 28px;
      line-height: 1.2;
      font-weight: 400;
      margin: 6px 0 6px;
    }
    .subline {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 13px;
      color: #C7BEB2;
      margin: 0;
    }
    .ref-box {
      text-align: right;
      flex-shrink: 0;
    }
    .ref-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: #E3C79E;
    }
    .perforation {
      position: relative;
      height: 22px;
      background: #FAF8F5;
      display: flex;
      align-items: center;
      padding: 0 24px;
    }
    .perforation-line {
      width: 100%;
      border-top: 1px dashed rgba(140, 130, 122, 0.45);
    }
    .grid {
      padding: 28px 34px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px 28px;
      background: #FFFFFF;
    }
    .cell {
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(28, 27, 24, 0.08);
    }
    .label {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 9px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #8C827A;
      margin-bottom: 5px;
    }
    .val {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 14px;
      font-weight: 600;
      color: #1C1B18;
      line-height: 1.45;
    }
    .val-sub {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 12px;
      color: #6B645B;
      margin-top: 2px;
    }
    .interests {
      padding: 0 34px 24px;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }
    .chip {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 11px;
      color: #4A453F;
      background: #FAF8F5;
      border: 1px solid rgba(196, 164, 124, 0.35);
      padding: 5px 10px;
    }
    .stub {
      background: #FAF8F5;
      border-top: 1px solid rgba(28, 27, 24, 0.1);
      padding: 18px 34px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #736B63;
    }
  </style>
</head>
<body>
  <div class="pass-wrap">
    <div class="masthead">
      <div>
        <p class="eyebrow">Journey Request Dossier</p>
        <h1 class="brand">ELARA · HERITAGE</h1>
      </div>
      <div class="status-pill">${escapeHtml(statusPillText)}</div>
    </div>
    <div class="hero-band">
      <div>
        <p class="eyebrow">${escapeHtml(pass.regionLabel)}</p>
        <h2 class="journey-title">${escapeHtml(pass.itineraryTitle)}</h2>
        <p class="subline">${escapeHtml(pass.duration)} · ${escapeHtml(pass.partyDescription)}</p>
      </div>
      <div class="ref-box">
        <p class="eyebrow" style="margin-bottom:4px;">Reference</p>
        <div class="ref-code">${escapeHtml(pass.referenceCode)}</div>
      </div>
    </div>
    <div class="perforation"><div class="perforation-line"></div></div>
    <div class="grid">
      <div class="cell">
        <div class="label">Lead Traveler</div>
        <div class="val">${escapeHtml(pass.travelerName)}</div>
        <div class="val-sub">${escapeHtml(pass.travelerEmail)}</div>
      </div>
      <div class="cell">
        <div class="label">Preferred Travel Window</div>
        <div class="val">${escapeHtml(pass.travelWindow)}</div>
        <div class="val-sub">${escapeHtml(pass.partyDescription)}</div>
      </div>
      <div class="cell">
        <div class="label">Preferred Stay</div>
        <div class="val">${escapeHtml(stayText)}</div>
      </div>
      <div class="cell">
        <div class="label">Indicative Estimate</div>
        <div class="val">${escapeHtml(estimateText)}</div>
        <div class="val-sub">${escapeHtml(estimateSubtext)}</div>
      </div>
    </div>
    ${
      privileges.length > 0
        ? `<div class="interests">
            <div class="label">Selected Experience Interests</div>
            <div class="chips">${privileges.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}</div>
          </div>`
        : ""
    }
    <div class="stub">
      <span>Not a confirmed reservation · Availability checked on review</span>
      <span>Issued ${escapeHtml(issued)}</span>
    </div>
  </div>
</body>
</html>`;
};

export const JourneyPass: React.FC<JourneyPassProps> = ({ pass, showActions = true }) => {
  const issued =
    pass.issuedDate ||
    new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  const estimateText = pass.isInvitedGuest
    ? "Complimentary · By Invitation"
    : pass.isGlobalInquiry || pass.totalInvestment <= 0
    ? "Custom Quote"
    : `$${pass.totalInvestment.toLocaleString()} USD`;
  const estimateSubtext = pass.isInvitedGuest
    ? "Invited guest · Subject to review"
    : "Planning estimate · No payment taken";
  const statusPillText = pass.isInvitedGuest
    ? "Invited Guest · In review"
    : pass.statusLabel || "In review · No payment taken";
  const privileges = (pass.privileges || []).filter(Boolean);

  const handlePrintPass = () => {
    const win = window.open("", "_blank", "width=880,height=920");
    if (!win) {
      window.print();
      return;
    }
    win.document.open();
    win.document.write(buildPrintablePassHtml(pass));
    win.document.close();
    win.focus();
    setTimeout(() => {
      win.print();
    }, 250);
  };

  const handleDownloadPass = () => {
    const html = buildPrintablePassHtml(pass);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ELARA-Pass-${pass.referenceCode}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="relative bg-white border border-[#C4A47C]/40 rounded-[3px] shadow-[0_24px_60px_-20px_rgba(20,18,14,0.22)] overflow-hidden">
        {/* Top Obsidian Masthead */}
        <div className="bg-[#14120E] text-[#FAF8F5] px-6 sm:px-8 py-6 border-b border-[#C4A47C]/25 relative">
          <div className="absolute inset-x-6 top-3 bottom-3 border border-[#C4A47C]/15 pointer-events-none rounded-[2px]" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-[0.32em] text-[#C4A47C] block mb-1.5">
                JOURNEY REQUEST PASS
              </span>
              <div className="font-serif-editorial text-lg sm:text-xl tracking-[0.28em] text-[#FAF8F5] uppercase">
                ELARA <span className="text-[#C4A47C]">·</span> HERITAGE
              </div>
            </div>

            <span className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-[2px] border border-[#C4A47C]/45 bg-[#C4A47C]/10 text-[9px] font-mono uppercase tracking-[0.2em] text-[#E3C79E] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {statusPillText}
            </span>
          </div>
        </div>

        {/* Route & Reference Band */}
        <div className="bg-[#1B1813] text-[#FAF8F5] px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-1.5 min-w-0">
            <span className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#C4A47C] block">
              {pass.regionLabel}
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#FAF8F5] leading-snug">
              {pass.itineraryTitle}
            </h3>
            <p className="text-xs text-[#BFB7AC] font-sans-clean">
              {pass.duration} · {pass.partyDescription}
            </p>
          </div>

          <div className="sm:text-right flex-shrink-0 border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-6">
            <span className="text-[9px] font-mono uppercase tracking-[0.26em] text-[#9E9589] block mb-1">
              REQUEST REFERENCE
            </span>
            <span className="font-mono text-base sm:text-lg font-bold tracking-wider text-[#E3C79E]">
              {pass.referenceCode}
            </span>
          </div>
        </div>

        {/* Perforated Boarding Divider */}
        <div className="relative h-6 bg-[#FAF8F5] flex items-center px-6 sm:px-8">
          <span
            aria-hidden="true"
            className="absolute -left-3 w-6 h-6 rounded-full bg-[#FAF8F5] border-r border-[#C4A47C]/35"
          />
          <div className="w-full border-t border-dashed border-[#C4A47C]/50" />
          <span
            aria-hidden="true"
            className="absolute -right-3 w-6 h-6 rounded-full bg-[#FAF8F5] border-l border-[#C4A47C]/35"
          />
        </div>

        {/* Dossier Details Grid */}
        <div className="px-6 sm:px-8 py-6 bg-white grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
          <div className="pb-4 border-b border-black/8">
            <span className="text-[9px] font-mono uppercase tracking-[0.24em] text-[#8C827A] block mb-1">
              LEAD TRAVELER
            </span>
            <p className="text-sm font-semibold text-[#1C1B18]">{pass.travelerName}</p>
            <p className="text-xs text-[#6B645B] mt-0.5 truncate">{pass.travelerEmail}</p>
          </div>

          <div className="pb-4 border-b border-black/8">
            <span className="text-[9px] font-mono uppercase tracking-[0.24em] text-[#8C827A] block mb-1">
              PREFERRED TRAVEL WINDOW
            </span>
            <p className="text-sm font-semibold text-[#1C1B18]">{pass.travelWindow}</p>
            <p className="text-xs text-[#6B645B] mt-0.5">{pass.partyDescription}</p>
          </div>

          <div className="pb-4 border-b border-black/8">
            <span className="text-[9px] font-mono uppercase tracking-[0.24em] text-[#8C827A] block mb-1">
              PREFERRED STAY
            </span>
            <p className="text-sm font-semibold text-[#1C1B18]">{pass.sanctuaryName}</p>
            {pass.suiteTier && (
              <p className="text-xs text-[#8C4A32] font-medium mt-0.5">{pass.suiteTier}</p>
            )}
          </div>

          <div className="pb-4 border-b border-black/8">
            <span className="text-[9px] font-mono uppercase tracking-[0.24em] text-[#8C827A] block mb-1">
              INDICATIVE ESTIMATE
            </span>
            <p className="text-sm font-mono font-bold text-[#1C1B18]">{estimateText}</p>
            <p className="text-xs text-[#6B645B] mt-0.5">{estimateSubtext}</p>
          </div>
        </div>

        {/* Selected Interests */}
        {privileges.length > 0 && (
          <div className="px-6 sm:px-8 pb-6 bg-white">
            <span className="text-[9px] font-mono uppercase tracking-[0.24em] text-[#8C827A] block mb-2.5">
              EXPERIENCE INTERESTS
            </span>
            <div className="flex flex-wrap gap-2">
              {privileges.map((item, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-sans-clean bg-[#FAF8F5] border border-[#C4A47C]/35 text-[#4A453F] px-3 py-1 rounded-[2px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Archival Stub Footer */}
        <div className="bg-[#FAF8F5] border-t border-black/10 px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-[#736B63]">
          <span>Not a confirmed reservation · Availability checked on review</span>
          <span className="text-[#1C1B18] font-semibold">Issued {issued}</span>
        </div>
      </div>

      {showActions && (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handlePrintPass}
            className="px-5 py-3 bg-[#14120E] hover:bg-[#2A241D] text-[#FAF8F5] border border-[#C4A47C]/40 text-[11px] font-mono uppercase tracking-[0.18em] font-semibold rounded-[2px] transition-colors cursor-pointer"
          >
            Print / Save Pass as PDF
          </button>
          <button
            type="button"
            onClick={handleDownloadPass}
            className="px-5 py-3 bg-white hover:bg-[#FAF8F5] text-[#1C1B18] border border-black/20 hover:border-black text-[11px] font-mono uppercase tracking-[0.18em] font-semibold rounded-[2px] transition-colors cursor-pointer"
          >
            Download Pass (.html)
          </button>
        </div>
      )}
    </div>
  );
};
