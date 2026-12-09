export interface TimelineStep {
  days: string;
  title: string;
  desc: string;
}

export interface ItineraryItem {
  id: string;
  title: string;
  duration: string;
  category: string;
  summary: string;
  image: string;
  badge: string;
  route: string[];
  highlights: string[];
  indicativePrice?: string;
  timeline?: TimelineStep[];
}

export interface SanctuaryItem {
  id: string;
  name: string;
  location: string;
  reviewScore: string;
  type: string;
  image: string;
  description: string;
}

export interface PlanningItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DestinationSpot {
  id: string;
  name: string;
  region: string;
  eraOrGeography: string;
  image: string;
  description: string;
  signaturePrivilege: string;
}

export interface RegionalCorridor {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  duration: string;
  image: string;
  destinations: string[];
  vibe: string;
}

export interface MapMarker {
  name: string;
  lat: number;
  lng: number;
  desc?: string;
}

export interface CountryMapData {
  center: [number, number];
  zoom: number;
  weLove: string;
  keyLocations: string[];
  keyExperiences: string;
  markers: MapMarker[];
}

export interface CountryData {
  id: string;
  name: string;
  continentId: string;
  continentName: string;
  title: string;
  tagline: string;
  leadParagraph: string;
  extendedText: string[];
  coordinates: string;
  collageImages: {
    url: string;
    caption: string;
    aspectRatio: string;
  }[];
  itineraries: ItineraryItem[];
  planningItems: PlanningItem[];
  sanctuaries: SanctuaryItem[];
  faqs: FaqItem[];
  architecturalHighlights?: DestinationSpot[];
  landscapeHighlights?: DestinationSpot[];
  regionalCorridors?: RegionalCorridor[];
  mapData?: CountryMapData;
}


