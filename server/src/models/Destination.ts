import { Schema, model, type InferSchemaType } from "mongoose";

const destinationSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    shortDescription: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      required: true,
      trim: true,
    },

    countryCode: {
      type: String,
      required: true,
      uppercase: true,
      minlength: 2,
      maxlength: 2,
      trim: true,
    },

    continent: {
      type: String,
      required: true,
      trim: true,
    },

    region: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    heritageType: {
      type: String,
      trim: true,
    },

    heroImage: {
      type: String,
      required: true,
      trim: true,
    },

    coordinates: {
      latitude: {
        type: Number,
        required: true,
      },

      longitude: {
        type: Number,
        required: true,
      },
    },

    bestTimeToVisit: {
      type: String,
      trim: true,
    },

    estimatedDuration: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export type Destination = InferSchemaType<typeof destinationSchema>;

const DestinationModel = model("Destination", destinationSchema);

export default DestinationModel;