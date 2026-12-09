import nodemailer from "nodemailer";

export interface BookingEmailData {
  referenceCode: string;
  travelerName: string;
  travelerEmail: string;
  itineraryTitle: string;
  duration: string;
  travelWindow: string;
  partyDescription: string;
  sanctuaryName: string;
  suiteTier: string;
  privileges: string[];
  totalInvestment: number;
  isInvitedGuest?: boolean;
}

const HTML_ESCAPES: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
};

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character] || character);

export const generateTripRequestEmailHtml = (data: BookingEmailData): string => {
  const safe = {
    travelerName: escapeHtml(data.travelerName),
    referenceCode: escapeHtml(data.referenceCode),
    travelWindow: escapeHtml(data.travelWindow),
    itineraryTitle: escapeHtml(data.itineraryTitle),
    duration: escapeHtml(data.duration),
    partyDescription: escapeHtml(data.partyDescription),
    sanctuaryName: escapeHtml(data.sanctuaryName),
    suiteTier: escapeHtml(data.suiteTier),
  };
  const estimateText = data.isInvitedGuest
    ? "Complimentary &middot; By Invitation"
    : data.totalInvestment > 0
    ? `$${data.totalInvestment.toLocaleString()} USD`
    : "Custom Quote";
  const estimateSubtext = data.isInvitedGuest
    ? "Invited guest &middot; Subject to review"
    : "Planning estimate &middot; Not a quote";
  const statusPillText = data.isInvitedGuest
    ? "Invited Guest &middot; In Review"
    : "In Review &middot; No Payment Taken";
  const preferenceList = data.privileges.length
    ? data.privileges
        .map(
          (item) =>
            `<span style="display:inline-block;margin:0 6px 8px 0;padding:5px 10px;background:#faf8f5;border:1px solid #d9cbb8;font-size:12px;color:#4a453f;border-radius:2px">${escapeHtml(item)}</span>`
        )
        .join("")
    : `<span style="font-size:13px;color:#736b63">No additional experiences selected.</span>`;

  return `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ELARA Journey Pass · ${safe.referenceCode}</title></head>
<body style="margin:0;padding:24px 12px;background:#f4efe6;color:#1c1b18;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #d8c8b0;border-collapse:collapse">
    <!-- Obsidian Masthead -->
    <tr>
      <td style="background:#14120e;padding:26px 32px;border-bottom:1px solid #3c3326">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td style="vertical-align:top">
              <div style="font-family:monospace;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#c4a47c;margin-bottom:6px">Journey Request Pass</div>
              <div style="font-family:Georgia,serif;font-size:20px;letter-spacing:6px;color:#faf8f5;text-transform:uppercase">ELARA <span style="color:#c4a47c">&middot;</span> HERITAGE</div>
            </td>
            <td style="text-align:right;vertical-align:top">
              <span style="display:inline-block;padding:6px 11px;border:1px solid #7d674b;background:#221d15;color:#e3c79e;font-family:monospace;font-size:10px;letter-spacing:1.5px;text-transform:uppercase">${statusPillText}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Route & Reference Band -->
    <tr>
      <td style="background:#1b1813;padding:24px 32px 26px;color:#faf8f5">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td style="vertical-align:bottom;padding-right:16px">
              <div style="font-family:monospace;font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:#c4a47c;margin-bottom:6px">Journey Dossier</div>
              <div style="font-family:Georgia,serif;font-size:24px;line-height:1.25;font-weight:400;color:#faf8f5">${safe.itineraryTitle}</div>
              <div style="font-size:13px;color:#bfb7ac;margin-top:6px">${safe.duration} &middot; ${safe.partyDescription}</div>
            </td>
            <td style="text-align:right;vertical-align:bottom;border-left:1px solid #352f27;padding-left:18px;white-space:nowrap">
              <div style="font-family:monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#9e9589;margin-bottom:4px">Reference</div>
              <div style="font-family:monospace;font-size:16px;font-weight:bold;letter-spacing:1px;color:#e3c79e">${safe.referenceCode}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Perforated Divider -->
    <tr>
      <td style="background:#faf8f5;padding:10px 32px">
        <div style="border-top:1px dashed #c4a47c;height:1px;line-height:1px">&nbsp;</div>
      </td>
    </tr>

    <!-- Greeting -->
    <tr>
      <td style="padding:22px 32px 10px">
        <div style="font-family:Georgia,serif;font-size:22px;color:#1c1b18;margin-bottom:8px">Thank you, ${safe.travelerName}.</div>
        <p style="margin:0;font-size:14px;line-height:1.65;color:#5a554e">We’ve received your journey request. Our team will review your preferred route and travel window, then follow up to discuss availability and next steps. This pass is a request record—it is not a confirmed reservation, and no payment has been taken.</p>
      </td>
    </tr>

    <!-- 2x2 Dossier Grid -->
    <tr>
      <td style="padding:18px 32px 8px">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse">
          <tr>
            <td width="50%" style="padding:12px 14px 12px 0;border-bottom:1px solid #ebe6de;vertical-align:top">
              <div style="font-family:monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#8c827a;margin-bottom:4px">Lead Traveler</div>
              <div style="font-size:14px;font-weight:bold;color:#1c1b18">${safe.travelerName}</div>
            </td>
            <td width="50%" style="padding:12px 0 12px 14px;border-bottom:1px solid #ebe6de;vertical-align:top">
              <div style="font-family:monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#8c827a;margin-bottom:4px">Preferred Window</div>
              <div style="font-size:14px;font-weight:bold;color:#1c1b18">${safe.travelWindow}</div>
            </td>
          </tr>
          <tr>
            <td width="50%" style="padding:14px 14px 12px 0;border-bottom:1px solid #ebe6de;vertical-align:top">
              <div style="font-family:monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#8c827a;margin-bottom:4px">Preferred Stay</div>
              <div style="font-size:14px;font-weight:bold;color:#1c1b18">${safe.sanctuaryName}</div>
              <div style="font-size:12px;color:#8c4a32;margin-top:2px">${safe.suiteTier}</div>
            </td>
            <td width="50%" style="padding:14px 0 12px 14px;border-bottom:1px solid #ebe6de;vertical-align:top">
              <div style="font-family:monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#8c827a;margin-bottom:4px">Indicative Estimate</div>
              <div style="font-family:monospace;font-size:15px;font-weight:bold;color:#1c1b18">${estimateText}</div>
              <div style="font-size:12px;color:#736b63;margin-top:2px">${estimateSubtext}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Experience Interests -->
    <tr>
      <td style="padding:14px 32px 24px">
        <div style="font-family:monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#8c827a;margin-bottom:8px">Experience Interests</div>
        <div>${preferenceList}</div>
      </td>
    </tr>

    <!-- Archival Stub Footer -->
    <tr>
      <td style="background:#faf8f5;border-top:1px solid #e6dfd5;padding:16px 32px;font-family:monospace;font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:#736b63;text-align:center">
        ELARA &middot; Not a confirmed reservation &middot; Availability checked on review
      </td>
    </tr>
  </table>
</body></html>`;
};

export const dispatchTripRequestReceipt = async (
  data: BookingEmailData
): Promise<{
  success: boolean;
  messageId?: string;
  previewHtml?: string;
  previewUrl?: string;
  mode: "smtp" | "ethereal" | "simulated";
}> => {
  const html = generateTripRequestEmailHtml(data);
  const smtpService = process.env.SMTP_SERVICE;
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const cleanPass = process.env.SMTP_PASS?.replace(/["\s]/g, "") || "";
  const subject = `ELARA trip request received · ${data.referenceCode}`;

  try {
    if ((smtpService || smtpHost) && smtpUser && cleanPass) {
      const transporter = smtpService
        ? nodemailer.createTransport({ service: smtpService, auth: { user: smtpUser, pass: cleanPass } })
        : nodemailer.createTransport({
            host: smtpHost,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === "true",
            auth: { user: smtpUser, pass: cleanPass },
          });
      const info = await transporter.sendMail({
        from: `"ELARA Travel" <${smtpUser}>`,
        to: data.travelerEmail,
        subject,
        html,
      });
      return { success: true, messageId: info.messageId, previewHtml: html, mode: "smtp" };
    }

    try {
      const testAccount = await nodemailer.createTestAccount();
      const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: { user: testAccount.user, pass: testAccount.pass },
      });
      const info = await transporter.sendMail({
        from: '"ELARA Travel" <requests@elara.example>',
        to: data.travelerEmail,
        subject,
        html,
      });
      return {
        success: true,
        messageId: info.messageId,
        previewHtml: html,
        previewUrl: nodemailer.getTestMessageUrl(info) || undefined,
        mode: "ethereal",
      };
    } catch (error) {
      console.warn("Ethereal email preview unavailable; using local receipt preview:", error);
    }

    return { success: true, messageId: `simulated-${Date.now()}`, previewHtml: html, mode: "simulated" };
  } catch (error) {
    console.error("Failed to dispatch trip request receipt:", error);
    return { success: false, previewHtml: html, mode: "simulated" };
  }
};
