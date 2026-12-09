import React from "react";
import { Link } from "react-router-dom";

const PRIVACY_SECTIONS = [
  {
    number: "01",
    title: "Information You Share With Us",
    body: [
      "When you submit a journey inquiry through ELARA Heritage, we collect only the details you choose to provide—such as your name, email address, phone number, preferred travel dates, party size, and route or accommodation preferences.",
      "If you sign in or save a traveler dossier, your profile preferences are stored so you can revisit and refine your planned routes.",
    ],
  },
  {
    number: "02",
    title: "How We Use Inquiry Details",
    body: [
      "Inquiry details are used solely to review route preferences, prepare indicative travel estimates, and follow up with you regarding your requested itinerary.",
      "Submitting a trip inquiry on ELARA does not confirm availability, create a binding reservation, or process any payment.",
    ],
  },
  {
    number: "03",
    title: "Email & Local Preview Features",
    body: [
      "Newsletter and journal signups entered in the footer are currently handled in local preview mode in your browser unless a live mail provider is explicitly configured.",
    ],
  },
  {
    number: "04",
    title: "Contact & Data Requests",
    body: [
      "You may request updates to, or removal of, any inquiry details you have submitted by writing to concierge@elara-heritage.com or calling +91 8080764172.",
    ],
  },
];

const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B18] font-sans-clean">
      {/* Header Band */}
      <section className="bg-[#0C171A] text-white px-6 pt-36 pb-16 md:px-10 md:pt-44 md:pb-20 border-b border-white/10">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#C4A47C] mb-4">
            ELARA Heritage · Legal &amp; Transparency
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-6xl font-normal tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base font-light leading-relaxed text-white/70">
            How ELARA Heritage handles inquiry details, traveler preferences, and correspondence.
          </p>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-4xl divide-y divide-black/10 border-y border-black/10">
          {PRIVACY_SECTIONS.map((sec) => (
            <div key={sec.number} className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
              <div className="md:col-span-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8C4A32] block mb-1.5">
                  Section {sec.number}
                </span>
                <h2 className="font-serif-editorial text-2xl font-normal text-[#1C1B18]">
                  {sec.title}
                </h2>
              </div>
              <div className="md:col-span-8 space-y-3 text-sm leading-relaxed text-[#4A453F] font-light">
                {sec.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-4xl mt-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C1B18] hover:text-[#8C4A32] transition-colors"
          >
            ← Return to Home
          </Link>
          <Link
            to="/book"
            className="bg-[#132229] hover:bg-[#8C4A32] text-[#F7F1E8] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors rounded-[2px]"
          >
            Plan a Journey →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage;
