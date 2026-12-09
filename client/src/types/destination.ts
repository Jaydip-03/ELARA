export interface Destination {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;

  country: string;
  countryCode: string;
  continent: string;
  region?: string;
  city?: string;

  category: string;
  heritageType?: string;

  heroImage: string;

  coordinates: {
    latitude: number;
    longitude: number;
  };

  bestTimeToVisit?: string;
  estimatedDuration?: string;

  createdAt: string;
  updatedAt: string;
}