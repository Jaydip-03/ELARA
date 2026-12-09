import type { Request, Response } from "express";
import BookingModel from "../models/Booking.js";
import { dispatchTripRequestReceipt } from "../services/emailService.js";
import type { AuthenticatedRequest } from "../middleware/authMiddleware.js";
import jwt from "jsonwebtoken";

const generateReferenceCode = (): string => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `ELR-IND-${new Date().getFullYear()}-${code}`;
};

const getAllowedInvitationCodes = (): string[] => {
  const configured = process.env.INVITATION_CODES;
  if (configured && configured.trim().length > 0) {
    return configured
      .split(",")
      .map((code) => code.trim().toUpperCase())
      .filter(Boolean);
  }
  return ["JAY-GUEST", "ELARA-FRIEND"];
};

const isValidInvitationCode = (code: unknown): { valid: boolean; normalized: string } => {
  const normalized = typeof code === "string" ? code.trim().toUpperCase() : "";
  if (!normalized) return { valid: false, normalized: "" };
  const allowed = getAllowedInvitationCodes();
  return { valid: allowed.includes(normalized), normalized };
};

export const validateInviteCode = (req: Request, res: Response): void => {
  const { valid, normalized } = isValidInvitationCode(req.body?.code);
  res.json({
    success: true,
    valid,
    code: valid ? normalized : "",
    message: valid
      ? "Invitation recognized — your request will be marked as an Invited Guest."
      : "Invitation code not recognized. You can still submit your request normally.",
  });
};

export const createBooking = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      countryId,
      destinationId,
      itineraryTitle,
      duration,
      travelWindow,
      partySize,
      partyDescription,
      sanctuaryName,
      suiteTier,
      privileges,
      leadTraveler,
      financials,
      invitationCode,
    } = req.body;

    if (!leadTraveler || !leadTraveler.name || !leadTraveler.email) {
      res.status(400).json({
        success: false,
        message: "Lead traveler name and email are required",
      });
      return;
    }

    const normalizedEmail = String(leadTraveler.email).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      res.status(400).json({ success: false, message: "Enter a valid email address" });
      return;
    }

    if (!itineraryTitle || !financials) {
      res.status(400).json({
        success: false,
        message: "Itinerary details and financials are required",
      });
      return;
    }

    const submittedAmounts = [
      Number(financials.basePrice),
      Number(financials.suiteUpgrade),
      Number(financials.addOnsPrice),
      Number(financials.totalInvestment),
    ];
    if (submittedAmounts.some((amount) => !Number.isFinite(amount) || amount < 0)) {
      res.status(400).json({ success: false, message: "Trip estimate must contain valid non-negative amounts" });
      return;
    }

    let referenceCode = generateReferenceCode();
    // Ensure uniqueness
    while (await BookingModel.findOne({ referenceCode })) {
      referenceCode = generateReferenceCode();
    }

    // Associate the request only with a user authenticated by a signed token.
    let finalUserId: string | null = null;
    if (req.headers.authorization?.startsWith("Bearer ")) {
      try {
        const token = req.headers.authorization.slice("Bearer ".length);
        const jwtSecret = process.env.JWT_SECRET || "elara_luxury_sovereign_secret_key_2026_jwt";
        const decoded = jwt.verify(token, jwtSecret) as { id?: string };
        if (decoded.id) finalUserId = decoded.id;
      } catch {
        // Continue with null userId
      }
    }

    const inviteCheck = isValidInvitationCode(invitationCode);

    const booking = await BookingModel.create({
      referenceCode,
      userId: finalUserId,
      countryId: countryId || "india",
      destinationId: destinationId || "maratha-citadels",
      itineraryTitle,
      duration: duration || "11 Days / 10 Nights",
      travelWindow: travelWindow || "Flexible — to discuss",
      partySize: partySize || 2,
      partyDescription: partyDescription || "2 Travelers (Couple)",
      sanctuaryName: sanctuaryName || "The Taj Mahal Palace & Tower",
      suiteTier: suiteTier || "Luxury Heritage Suite",
      privileges: privileges || [],
      leadTraveler,
      financials: {
        basePrice: submittedAmounts[0],
        suiteUpgrade: submittedAmounts[1],
        addOnsPrice: submittedAmounts[2],
        totalInvestment: submittedAmounts[3],
        depositPaid: 0,
        balanceDue: 0,
      },
      status: "custodian_review",
      invitationCode: inviteCheck.valid ? inviteCheck.normalized : "",
      isInvitedGuest: inviteCheck.valid,
      emailDispatched: false,
    });

    // Dispatch a receipt for the inquiry; it is not a booking confirmation.
    const emailResult = await dispatchTripRequestReceipt({
      referenceCode,
      travelerName: leadTraveler.name,
      travelerEmail: normalizedEmail,
      itineraryTitle,
      duration: booking.duration,
      travelWindow: booking.travelWindow,
      partyDescription: booking.partyDescription,
      sanctuaryName: booking.sanctuaryName,
      suiteTier: booking.suiteTier,
      privileges: booking.privileges,
      totalInvestment: booking.financials?.totalInvestment || 0,
      isInvitedGuest: inviteCheck.valid,
    });

    if (emailResult.success && emailResult.mode === "smtp") {
      booking.emailDispatched = true;
      await booking.save();
    }

    res.status(201).json({
      success: true,
      message: "Trip request received",
      data: booking,
      emailPreview: emailResult.previewHtml,
      previewUrl: emailResult.previewUrl,
      emailMode: emailResult.mode,
    });
  } catch (error) {
    console.error("Create trip request error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit trip request",
    });
  }
};

export const getUserBookings = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Unauthorized" });
      return;
    }

    const userEmail = (req.user.email || "").trim();
    const bookings = await BookingModel.find({
      $or: [
        { userId: req.user.id },
        { "leadTraveler.email": userEmail.toLowerCase() },
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    console.error("Get user bookings error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve trip requests",
    });
  }
};
