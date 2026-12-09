import { Schema, model, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    title: {
      type: String,
      trim: true,
      default: "",
    },
    membershipTier: {
      type: String,
      default: "Archival Patron",
      trim: true,
    },
    passportCountry: {
      type: String,
      trim: true,
      default: "United States",
    },
    dietaryPreferences: {
      type: String,
      trim: true,
      default: "None specified",
    },
  },
  {
    timestamps: true,
  }
);

export type User = InferSchemaType<typeof userSchema>;
const UserModel = model("User", userSchema);

export default UserModel;
