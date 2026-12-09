import { z } from "zod";

export const createDestinationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters"),

  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain lowercase letters, numbers, and hyphens only"
    ),

  shortDescription: z
    .string()
    .trim()
    .min(10, "Short description must be at least 10 characters"),

  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters"),

  country: z.string().trim().min(2, "Country is required"),

  countryCode: z
    .string()
    .trim()
    .length(2, "Country code must contain 2 characters")
    .toUpperCase(),

  continent: z.string().trim().min(2, "Continent is required"),

  region: z.string().trim().optional(),

  city: z.string().trim().optional(),

  category: z.string().trim().min(2, "Category is required"),

  heritageType: z.string().trim().optional(),

  heroImage: z
    .string()
    .trim()
    .url("Hero image must be a valid URL"),

  coordinates: z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
  }),

  bestTimeToVisit: z.string().trim().optional(),

  estimatedDuration: z.string().trim().optional(),
});

export type CreateDestinationInput = z.infer<
  typeof createDestinationSchema
>;