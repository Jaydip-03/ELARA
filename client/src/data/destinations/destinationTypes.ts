export interface DestinationPrivilege {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon?: string;
}

export interface DestinationLandmark {
  id: string;
  name: string;
  era: string;
  location: string;
  image: string;
  description: string;
  historicalSignificance: string;
  elaraPrivilege: string;
  coordinates: [number, number]; // [lat, lng]
}

export interface DestinationStay {
  id: string;
  name: string;
  estateType: string;
  location: string;
  image: string;
  heritageRating: string;
  description: string;
  signatureSuite: string;
  pricePerNight: string;
}

export interface SeasonalInsight {
  season: string;
  months: string;
  temperature: string;
  description: string;
  idealFor: string;
}

export interface CulturalFestival {
  name: string;
  month: string;
  description: string;
}

export interface DestinationMapMarker {
  id: string;
  name: string;
  category: "monument" | "sanctuary" | "viewpoint" | "experience";
  lat: number;
  lng: number;
  snippet: string;
}

export interface DestinationData {
  id: string;
  name: string;
  countryId: string;
  countryName: string;
  continentId: string;
  continentName: string;
  tagline: string;
  title: string;
  subtitle: string;
  coordinates: string;
  altitude: string;
  primaryEra: string;
  bestMonths: string;
  heroImage: string;
  heroGallery: {
    url: string;
    caption: string;
    aspectRatio?: string;
  }[];
  leadQuote: string;
  quoteAuthor: string;
  overviewParagraphs: string[];
  extendedHistory: string[];
  privileges: DestinationPrivilege[];
  landmarks: DestinationLandmark[];
  stays: DestinationStay[];
  seasonalGuide: SeasonalInsight[];
  culturalFestivals: CulturalFestival[];
  mapCenter: [number, number];
  mapZoom: number;
  mapMarkers: DestinationMapMarker[];
  connectedItineraryIds: string[];
  practicalTips: {
    title: string;
    content: string;
  }[];
}
