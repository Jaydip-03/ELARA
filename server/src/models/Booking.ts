import { Schema, model, type InferSchemaType } from "mongoose";

const bookingSchema = new Schema(
  {
    referenceCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    countryId: {
      type: String,
      required: true,
      default: "india",
      trim: true,
    },
    destinationId: {
      type: String,
      required: true,
      trim: true,
    },
    itineraryTitle: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: String,
      required: true,
      default: "11 Days / 10 Nights",
    },
    travelWindow: {
      type: String,
      required: true,
      trim: true,
    },
    partySize: {
      type: Number,
      required: true,
      default: 2,
    },
    partyDescription: {
      type: String,
      default: "2 Travelers (Couple)",
    },
    sanctuaryName: {
      type: String,
      required: true,
      trim: true,
    },
    suiteTier: {
      type: String,
      required: true,
      trim: true,
    },
    privileges: {
      type: [String],
      default: [],
    },
    leadTraveler: {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true, trim: true },
      phone: { type: String, default: "", trim: true },
      title: { type: String, default: "" },
      passportCountry: { type: String, default: "" },
      dietaryPreferences: { type: String, default: "" },
      specialNotes: { type: String, default: "" },
    },
    financials: {
      basePrice: { type: Number, default: 0 },
      suiteUpgrade: { type: Number, default: 0 },
      addOnsPrice: { type: Number, default: 0 },
      totalInvestment: { type: Number, required: true },
      depositPaid: { type: Number, required: true },
      balanceDue: { type: Number, required: true },
    },
    status: {
      type: String,
      enum: ["confirmed", "custodian_review", "completed", "cancelled"],
      default: "custodian_review",
    },
    invitationCode: {
      type: String,
      default: "",
      uppercase: true,
      trim: true,
    },
    isInvitedGuest: {
      type: Boolean,
      default: false,
    },
    emailDispatched: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export type Booking = InferSchemaType<typeof bookingSchema>;
const BookingModel = model("Booking", bookingSchema);

export default BookingModel;
