// ELARA Sovereign Archival Deed Generator & Wax Seal Engine
// Handcrafted for Quiet Luxury, High-End Print-to-PDF & Sovereign Dossier Exports

export interface ArchivalDossierData {
  referenceCode: string;
  leadTraveler: {
    title?: string;
    name: string;
    email: string;
    phone?: string;
    passportCountry?: string;
    dietaryPreferences?: string;
    specialNotes?: string;
  };
  itineraryTitle: string;
  destinationId?: string;
  countryId?: string;
  duration: string;
  travelWindow: string;
  partySize: number;
  partyDescription?: string;
  sanctuaryName: string;
  suiteTier?: string;
  privileges: string[];
  financials: {
    basePrice?: number;
    suiteUpgrade?: number;
    addOnsPrice?: number;
    totalInvestment: number;
    depositPaid: number;
    balanceDue: number;
  };
  isFriendOfJay?: boolean;
  friendReferralCode?: string;
  createdAt?: string;
}

export function getGoldWaxSealSvg(theme: 'parchment' | 'velvet' = 'parchment'): string {
  const isDark = theme === 'velvet';
  const primaryGold = isDark ? '#D4B58D' : '#9E7A3E';
  const darkGold = isDark ? '#9E7A3E' : '#6E5224';
  const sealId = 'seal_' + Math.random().toString(36).substring(2, 8);

  return `
    <div style="position: relative; display: inline-block; width: 140px; height: 140px; margin: 0 auto;">
      <!-- Hanging Silk Ribbon Behind Seal -->
      <svg width="140" height="140" viewBox="0 0 140 140" style="position: absolute; top: 0; left: 0; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.25)); pointer-events: none;">
        <!-- Left ribbon tail -->
        <path d="M 52 70 L 40 132 L 52 122 L 64 132 L 58 70 Z" fill="${isDark ? '#5C2216' : '#7D2A1C'}" opacity="0.9" />
        <!-- Right ribbon tail -->
        <path d="M 88 70 L 76 132 L 88 122 L 100 132 L 94 70 Z" fill="${isDark ? '#4A1B11' : '#662217'}" opacity="0.95" />
      </svg>

      <!-- Wax Seal SVG -->
      <svg width="140" height="140" viewBox="0 0 160 160" style="position: relative; z-index: 2; filter: drop-shadow(0 6px 12px rgba(0,0,0,0.3));">
        <defs>
          <radialGradient id="waxBase_${sealId}" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="${isDark ? '#8A2B1A' : '#A83B25'}" />
            <stop offset="65%" stop-color="${isDark ? '#5E1B0E' : '#7A2413'}" />
            <stop offset="100%" stop-color="${isDark ? '#3D0F07' : '#4E1308'}" />
          </radialGradient>
          <linearGradient id="waxGold_${sealId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F5DEB3" />
            <stop offset="30%" stop-color="${primaryGold}" />
            <stop offset="70%" stop-color="${darkGold}" />
            <stop offset="100%" stop-color="#F5DEB3" />
          </linearGradient>
          <path id="textCircle_${sealId}" d="M 80, 80 m -54, 0 a 54,54 0 1,1 108,0 a 54,54 0 1,1 -108,0" />
        </defs>

        <!-- Irregular outer wax puddle / rim -->
        <path d="M 80 8 C 118 7, 148 35, 151 72 C 154 109, 126 148, 88 152 C 50 156, 12 128, 9 90 C 6 52, 42 9, 80 8 Z"
              fill="url(#waxBase_${sealId})" stroke="${isDark ? '#4A140A' : '#5C1A0E'}" stroke-width="2" />

        <!-- Outer Beaded Ridge -->
        <circle cx="80" cy="80" r="63" fill="none" stroke="url(#waxGold_${sealId})" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.8" />

        <!-- Inner Beveled Ring -->
        <circle cx="80" cy="80" r="56" fill="none" stroke="url(#waxGold_${sealId})" stroke-width="1.8" opacity="0.9" />
        <circle cx="80" cy="80" r="42" fill="none" stroke="url(#waxGold_${sealId})" stroke-width="1" opacity="0.75" />

        <!-- Circular Inscription Around Perimeter -->
        <text font-family="'Cinzel', 'Georgia', serif" font-size="7.5" font-weight="bold" letter-spacing="1.8" fill="url(#waxGold_${sealId})">
          <textPath href="#textCircle_${sealId}" startOffset="50%" text-anchor="middle">
            FOUNDER JAY DESALE • ELARA SOVEREIGN ARCHIVE •
          </textPath>
        </text>

        <!-- Center Crest: Crown + Monogram -->
        <g transform="translate(80, 80)">
          <!-- Small Crown Top -->
          <path d="M -12 -12 L -7 -6 L 0 -13 L 7 -6 L 12 -12 L 9 -3 L -9 -3 Z" fill="url(#waxGold_${sealId})" />
          <circle cx="0" cy="-14" r="1.2" fill="#FFF7EB" />
          <circle cx="-12" cy="-13" r="1" fill="#FFF7EB" />
          <circle cx="12" cy="-13" r="1" fill="#FFF7EB" />

          <!-- Center Monogram 'E' -->
          <text x="0" y="11" font-family="'Cinzel', 'Georgia', serif" font-size="17" font-weight="bold"
                fill="url(#waxGold_${sealId})" text-anchor="middle" letter-spacing="1">
            E
          </text>
          <!-- Roman Numerals Beneath -->
          <text x="0" y="20" font-family="'Cinzel', 'Georgia', serif" font-size="5" font-weight="600"
                fill="url(#waxGold_${sealId})" text-anchor="middle" letter-spacing="1.5" opacity="0.9">
            MMXXVI
          </text>
        </g>
      </svg>
    </div>
  `;
}

export function generateRoyalArchivalDeedHtml(
  data: ArchivalDossierData,
  theme: 'parchment' | 'velvet' = 'parchment'
): string {
  const isVelvet = theme === 'velvet';

  const bgColor = isVelvet ? '#0F0E0B' : '#FAF7F0';
  const paperBg = isVelvet ? '#171511' : '#FFFDF9';
  const primaryText = isVelvet ? '#FAF8F5' : '#1F1B16';
  const secondaryText = isVelvet ? '#A89F91' : '#6B6255';
  const accentGold = isVelvet ? '#D4B58D' : '#8A6836';
  const goldBorder = isVelvet ? 'rgba(212, 181, 141, 0.35)' : 'rgba(184, 148, 94, 0.45)';
  const boxBg = isVelvet ? '#1E1B15' : '#F6F1E6';
  const hairline = isVelvet ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';

  const formattedTotal = (data.financials?.totalInvestment || 0).toLocaleString();
  const formattedDeposit = (data.financials?.depositPaid || 0).toLocaleString();
  const formattedBalance = (data.financials?.balanceDue || 0).toLocaleString();

  const sealMarkup = getGoldWaxSealSvg(theme);

  const grantedPrivileges = data.privileges && data.privileges.length > 0
    ? data.privileges
    : [
        'Concept Itinerary Outline & Route Notes',
        'Imperial Heritage Sanctuary Suite Allocation',
        'Subject to Availability Review',
      ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ELARA Sovereign Dossier Deed · ${data.referenceCode}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      background-color: ${bgColor};
      color: ${primaryText};
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 15px;
      line-height: 1.6;
      padding: 36px 16px;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    .deed-canvas {
      max-width: 820px;
      margin: 0 auto;
      background-color: ${paperBg};
      border: 1px solid ${goldBorder};
      box-shadow: 0 25px 60px rgba(0,0,0,${isVelvet ? '0.6' : '0.12'});
      position: relative;
      padding: 48px 52px;
      border-radius: 2px;
    }
    .deed-inner-frame {
      position: absolute;
      inset: 12px;
      border: 1px solid ${goldBorder};
      pointer-events: none;
    }
    .corner-ornament {
      position: absolute;
      width: 14px;
      height: 14px;
      border: 1px solid ${accentGold};
    }
    .corner-tl { top: 8px; left: 8px; border-right: none; border-bottom: none; }
    .corner-tr { top: 8px; right: 8px; border-left: none; border-bottom: none; }
    .corner-bl { bottom: 8px; left: 8px; border-right: none; border-top: none; }
    .corner-br { bottom: 8px; right: 8px; border-left: none; border-top: none; }

    .header-block {
      text-align: center;
      margin-bottom: 32px;
      position: relative;
    }
    .order-label {
      font-family: 'Cinzel', serif;
      font-size: 10px;
      letter-spacing: 0.38em;
      text-transform: uppercase;
      color: ${accentGold};
      font-weight: 700;
      margin-bottom: 8px;
      display: block;
    }
    .brand-title {
      font-family: 'Cinzel', serif;
      font-size: 34px;
      letter-spacing: 0.28em;
      font-weight: 600;
      color: ${primaryText};
      margin-bottom: 6px;
    }
    .doc-type {
      font-family: 'Cormorant Garamond', serif;
      font-size: 15px;
      font-style: italic;
      color: ${secondaryText};
      letter-spacing: 0.08em;
    }
    .ref-badge {
      display: inline-block;
      margin-top: 14px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.16em;
      padding: 4px 16px;
      border: 1px solid ${goldBorder};
      background: ${boxBg};
      color: ${accentGold};
      font-weight: 600;
    }

    /* VIP Friend Of Jay Banner */
    .vip-royal-charter {
      background: ${isVelvet ? 'linear-gradient(135deg, #2B1E12 0%, #17130E 100%)' : 'linear-gradient(135deg, #FBF4E8 0%, #F5E8D3 100%)'};
      border: 2px solid ${accentGold};
      padding: 24px 28px;
      margin-bottom: 32px;
      position: relative;
      box-shadow: 0 8px 24px rgba(184, 148, 94, ${isVelvet ? '0.2' : '0.15'});
    }
    .vip-badge-ribbon {
      font-family: 'Cinzel', serif;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: ${accentGold};
      margin-bottom: 6px;
      display: block;
    }
    .vip-headline {
      font-family: 'Cinzel', serif;
      font-size: 20px;
      letter-spacing: 0.12em;
      color: ${primaryText};
      margin-bottom: 10px;
    }
    .vip-body {
      font-family: 'Cormorant Garamond', serif;
      font-size: 15.5px;
      font-style: italic;
      color: ${primaryText};
      line-height: 1.65;
    }

    /* Sectional Grid */
    .grid-duo {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 28px;
    }
    @media (max-width: 640px) {
      .grid-duo {
        grid-template-columns: 1fr;
        gap: 18px;
      }
      .deed-canvas {
        padding: 32px 20px;
      }
    }

    .info-card {
      background: ${boxBg};
      border: 1px solid ${hairline};
      padding: 20px 22px;
      border-radius: 1px;
    }
    .card-label {
      font-family: 'Cinzel', serif;
      font-size: 9.5px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: ${accentGold};
      font-weight: 700;
      margin-bottom: 8px;
      display: block;
    }
    .card-heading {
      font-family: 'Cinzel', serif;
      font-size: 16px;
      font-weight: 600;
      color: ${primaryText};
      margin-bottom: 4px;
    }
    .card-sub {
      font-family: 'Cormorant Garamond', serif;
      font-size: 14.5px;
      color: ${secondaryText};
    }

    /* Itinerary Route & Clearances */
    .full-card {
      background: ${boxBg};
      border: 1px solid ${hairline};
      padding: 22px 24px;
      margin-bottom: 28px;
    }
    .privilege-list {
      list-style: none;
      margin-top: 10px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px 18px;
    }
    @media (max-width: 640px) {
      .privilege-list {
        grid-template-columns: 1fr;
      }
    }
    .privilege-item {
      font-family: 'Cormorant Garamond', serif;
      font-size: 14.5px;
      color: ${primaryText};
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .privilege-check {
      color: ${accentGold};
      font-weight: bold;
      font-size: 13px;
    }

    /* Financial Ledger */
    .ledger-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 32px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
    }
    .ledger-table th {
      text-align: left;
      font-family: 'Cinzel', serif;
      font-size: 9.5px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: ${accentGold};
      padding: 10px 14px;
      border-bottom: 1px solid ${goldBorder};
    }
    .ledger-table td {
      padding: 12px 14px;
      border-bottom: 1px solid ${hairline};
      color: ${primaryText};
    }
    .ledger-total-row td {
      font-size: 13.5px;
      font-weight: 700;
      border-top: 1px solid ${goldBorder};
      border-bottom: 2px solid ${goldBorder};
      color: ${primaryText};
    }

    /* Signatures and Wax Seal Footing */
    .attestation-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin-top: 36px;
      padding-top: 28px;
      border-top: 1px solid ${goldBorder};
    }
    .sig-col {
      flex: 1;
      text-align: center;
    }
    .sig-script {
      font-family: 'Cormorant Garamond', cursive, serif;
      font-style: italic;
      font-size: 26px;
      font-weight: 600;
      color: ${accentGold};
      line-height: 1.2;
      margin-bottom: 4px;
    }
    .sig-line {
      width: 140px;
      height: 1px;
      background: ${goldBorder};
      margin: 8px auto 6px auto;
    }
    .sig-title {
      font-family: 'Cinzel', serif;
      font-size: 8.5px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: ${secondaryText};
      font-weight: 600;
    }
    .seal-col {
      flex-shrink: 0;
      text-align: center;
    }

    .deed-audit-sub {
      text-align: center;
      margin-top: 30px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.18em;
      color: ${secondaryText};
      text-transform: uppercase;
    }

    /* High-Fidelity Print & Save-to-PDF Rules */
    @media print {
      body {
        background: #FFFFFF !important;
        color: #111111 !important;
        padding: 0 !important;
      }
      .deed-canvas {
        box-shadow: none !important;
        border: 1px solid #777777 !important;
        max-width: 100% !important;
        padding: 24px 30px !important;
        background: #FFFFFF !important;
      }
      .deed-inner-frame {
        border-color: #888888 !important;
      }
      .vip-royal-charter {
        background: #FDFBF7 !important;
        border-color: #444444 !important;
      }
      .info-card, .full-card {
        background: #FAFAFA !important;
        border-color: #E0E0E0 !important;
      }
      .ref-badge {
        background: #F2F2F2 !important;
        border-color: #888888 !important;
        color: #222222 !important;
      }
      .ledger-table th, .ledger-total-row td {
        border-color: #333333 !important;
      }
      @page {
        size: A4 portrait;
        margin: 10mm 12mm;
      }
    }
  </style>
</head>
<body>

  <main class="deed-canvas">
    <div class="deed-inner-frame"></div>
    <div class="corner-ornament corner-tl"></div>
    <div class="corner-ornament corner-tr"></div>
    <div class="corner-ornament corner-bl"></div>
    <div class="corner-ornament corner-br"></div>

    <!-- Masthead -->
    <header class="header-block">
      <span class="order-label">Sovereign Expeditions · Archival Order MMXXVI</span>
      <h1 class="brand-title">E L A R A</h1>
      <p class="doc-type">Patron Dossier &amp; Prototype Journey Inquiry</p>
      <div class="ref-badge">DEED REF: ${data.referenceCode}</div>
    </header>

    <!-- VIP / Friend of Jay Royal Grant -->
    ${data.isFriendOfJay ? `
    <section class="vip-royal-charter">
      <span class="vip-badge-ribbon">👑 Special Decree · Founder's Friendship Charter</span>
      <h2 class="vip-headline">HONORED GUEST OF JAY DESALE</h2>
      <p class="vip-body">
        "By personal authorization of Founder Jay Desale, the bearer of this archival deed is registered with sovereign VIP immunities. 
        All palace suites, private dawn citadel gate openings, and personal master epigraphists across India have been gifted 
        under Jay's Friendship Charter. Total journey valuation: 100% sponsored courtesy of Jay Desale."
      </p>
    </section>
    ` : ''}

    <!-- Primary Details Grid -->
    <div class="grid-duo">
      <div class="info-card">
        <span class="card-label">Lead Steward / Traveler</span>
        <h3 class="card-heading">${data.leadTraveler.title ? data.leadTraveler.title + ' ' : ''}${data.leadTraveler.name}</h3>
        <p class="card-sub">${data.partyDescription || data.partySize + ' Sovereign Guests'}</p>
        <p class="card-sub" style="font-size: 12.5px; margin-top: 4px; font-family: 'JetBrains Mono', monospace;">
          ${data.leadTraveler.email} ${data.leadTraveler.phone ? '· ' + data.leadTraveler.phone : ''}
        </p>
        <p class="card-sub" style="font-size: 12.5px; margin-top: 2px;">
          Origin: ${data.leadTraveler.passportCountry || 'United Kingdom'}
        </p>
      </div>

      <div class="info-card">
        <span class="card-label">Confirmed Expedition Blueprint</span>
        <h3 class="card-heading">${data.itineraryTitle}</h3>
        <p class="card-sub">Duration: ${data.duration}</p>
        <p class="card-sub" style="font-size: 13.5px; margin-top: 4px;">
          Calendar Window: <strong>${data.travelWindow}</strong>
        </p>
        <p class="card-sub" style="font-size: 12.5px; margin-top: 2px;">
          Sanctuary: ${data.sanctuaryName} (${data.suiteTier || 'Imperial Royal Suite'})
        </p>
      </div>
    </div>

    <!-- Granted Privileges Section -->
    <div class="full-card">
      <span class="card-label">Requested Focus &amp; Itinerary Notes</span>
      <ul class="privilege-list">
        ${grantedPrivileges.map((p) => `
          <li class="privilege-item">
            <span class="privilege-check">✓</span>
            <span>${p}</span>
          </li>
        `).join('')}
      </ul>
    </div>

    <!-- Financial Ledger -->
    <table class="ledger-table">
      <thead>
        <tr>
          <th>Description of Inquiry Item</th>
          <th>Stipulation</th>
          <th style="text-align: right;">Valuation (USD)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Indicative Itinerary Outline (${data.partySize} Travelers)</td>
          <td>Standard Royal Access</td>
          <td style="text-align: right;">$${((data.financials?.basePrice) || (data.financials?.totalInvestment * 0.75) || 0).toLocaleString()}</td>
        </tr>
        <tr>
          <td>Sanctuary Palace Suite Allocation (${data.sanctuaryName})</td>
          <td>${data.suiteTier || 'Imperial Suite'}</td>
          <td style="text-align: right;">$${((data.financials?.suiteUpgrade) || (data.financials?.totalInvestment * 0.15) || 0).toLocaleString()}</td>
        </tr>
        <tr>
          <td>Requested Highlights &amp; Preferences</td>
          <td>Granted Privileges Included</td>
          <td style="text-align: right;">$${((data.financials?.addOnsPrice) || (data.financials?.totalInvestment * 0.1) || 0).toLocaleString()}</td>
        </tr>
        <tr class="ledger-total-row">
          <td>TOTAL ROYAL VALUATION</td>
          <td>Ledger Stamped</td>
          <td style="text-align: right;">$${formattedTotal} USD</td>
        </tr>
        ${data.isFriendOfJay ? `
        <tr style="background: ${boxBg}; color: ${accentGold}; font-weight: 700;">
          <td>FOUNDER'S SPONSORSHIP (FRIEND OF JAY)</td>
          <td>Full Courtesy of Jay Desale</td>
          <td style="text-align: right; color: ${accentGold};">- $${formattedTotal} USD</td>
        </tr>
        <tr style="font-weight: 700;">
          <td>NET PAYABLE BY BEARER</td>
          <td>GIFTED IN FULL</td>
          <td style="text-align: right; color: ${isVelvet ? '#68D391' : '#228B22'};">$0 USD</td>
        </tr>
        ` : `
        <tr>
          <td>ESTIMATED DEPOSIT REFERENCE</td>
          <td>Prototype Estimate (No Payment Taken)</td>
          <td style="text-align: right;">$${formattedDeposit} USD</td>
        </tr>
        <tr>
          <td>ESTIMATED REMAINING BALANCE</td>
          <td>Due 45 Days Prior</td>
          <td style="text-align: right;">$${formattedBalance} USD</td>
        </tr>
        `}
      </tbody>
    </table>

    <!-- Attestation & Signatures with Golden Wax Seal -->
    <footer class="attestation-footer">
      <div class="sig-col">
        <div class="sig-script">Jay Desale</div>
        <div class="sig-line"></div>
        <div class="sig-title">Jay Desale</div>
        <div class="sig-title" style="font-size: 7.5px; margin-top: 2px; opacity: 0.7;">Founder & Sovereign Curator</div>
      </div>

      <div class="seal-col">
        ${sealMarkup}
      </div>

      <div class="sig-col">
        <div class="sig-script">A. Montague</div>
        <div class="sig-line"></div>
        <div class="sig-title">Alastair Montague</div>
        <div class="sig-title" style="font-size: 7.5px; margin-top: 2px; opacity: 0.7;">Master Registrar · Elara Trust</div>
      </div>
    </footer>

    <p class="deed-audit-sub">
      ELARA Prototype Journey Dossier · Not a Confirmed Reservation or Payment Receipt
    </p>
  </main>

</body>
</html>`;
}

export function downloadArchivalDeed(data: ArchivalDossierData, theme: 'parchment' | 'velvet' = 'parchment') {
  const html = generateRoyalArchivalDeedHtml(data, theme);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ELARA-DEED-${data.referenceCode}-${theme.toUpperCase()}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
