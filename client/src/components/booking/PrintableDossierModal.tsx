import React, { useState } from "react";
import type { ArchivalDossierData } from "../../utils/archivalDeedGenerator";
import {
  generateRoyalArchivalDeedHtml,
  downloadArchivalDeed,
} from "../../utils/archivalDeedGenerator";

interface PrintableDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  referenceCode: string;
  emailHtml?: string;
  dossierData?: ArchivalDossierData;
}

export const PrintableDossierModal: React.FC<PrintableDossierModalProps> = ({
  isOpen,
  onClose,
  referenceCode,
  emailHtml = "",
  dossierData,
}) => {
  const [theme, setTheme] = useState<"parchment" | "velvet">("parchment");

  if (!isOpen) return null;

  // Determine active HTML
  const activeHtml = dossierData
    ? generateRoyalArchivalDeedHtml(dossierData, theme)
    : emailHtml;

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(activeHtml);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 400);
    }
  };

  const handleDownload = () => {
    if (dossierData) {
      downloadArchivalDeed(dossierData, theme);
    } else {
      const blob = new Blob([activeHtml], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `ELARA-DOSSIER-${referenceCode}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-5xl bg-[#14120E] text-white rounded-[3px] border border-[#C4A47C]/40 shadow-2xl overflow-hidden flex flex-col h-[94vh] max-h-[94vh]">
        {/* Top Header Bar */}
        <div className="p-3.5 sm:p-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-black/70 flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E06D44] animate-pulse" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C4A47C] font-semibold">
                  ROYAL SOVEREIGN DOSSIER & DEED
                </span>
                {dossierData?.isFriendOfJay && (
                  <span className="text-[9px] font-mono uppercase px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-[2px] flex items-center gap-1 font-bold">
                    <span>👑</span>
                    <span>Friend of Jay VIP</span>
                  </span>
                )}
              </div>
              <span className="text-xs font-mono text-white/70 block mt-0.5">
                Archival Reference: <strong className="text-white">{referenceCode}</strong>
              </span>
            </div>
          </div>

          {/* Controls: Theme toggle + Print + Download + Close */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-3">
            {dossierData && (
              <div className="flex items-center bg-[#1D1B17] border border-white/10 rounded-[2px] p-0.5 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setTheme("parchment")}
                  className={`px-3 py-1 rounded-[2px] transition-all cursor-pointer ${
                    theme === "parchment"
                      ? "bg-[#C4A47C] text-[#14120E] font-bold shadow-xs"
                      : "text-white/60 hover:text-white"
                  }`}
                  title="Royal Parchment Deed with Gold Wax Seal"
                >
                  📜 Royal Parchment
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("velvet")}
                  className={`px-3 py-1 rounded-[2px] transition-all cursor-pointer ${
                    theme === "velvet"
                      ? "bg-[#C4A47C] text-[#14120E] font-bold shadow-xs"
                      : "text-white/60 hover:text-white"
                  }`}
                  title="Midnight Velvet Dispatch Edition"
                >
                  🌙 Midnight Velvet
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs font-mono uppercase font-bold tracking-wider rounded-[2px] transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
              title="Print to printer or Save to PDF"
            >
              <span>🖨️</span>
              <span className="hidden sm:inline">Print / Save Sovereign PDF</span>
              <span className="sm:hidden">Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="px-3 py-1.5 sm:py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase font-medium tracking-wider rounded-[2px] transition-colors cursor-pointer flex items-center gap-1.5"
              title="Download Archival Deed as standalone HTML"
            >
              <span>📥</span>
              <span className="hidden md:inline">Download Deed</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dossier modal"
              className="text-white/60 hover:text-white text-2xl font-light leading-none p-1 cursor-pointer transition-colors ml-1"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Live Deed Preview via isolated iframe */}
        <div className="flex-1 overflow-hidden p-2 sm:p-4 bg-[#0A0907] flex justify-center items-stretch">
          <iframe
            title="Archival Dossier Deed Preview"
            srcDoc={activeHtml}
            className="w-full h-full border border-white/10 rounded-[2px] shadow-2xl bg-[#0F0E0B]"
            style={{ minHeight: "100%" }}
          />
        </div>
      </div>
    </div>
  );
};

export default PrintableDossierModal;
