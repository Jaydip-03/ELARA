import { INDIA_DESTINATIONS } from "./indiaDestinations";
import type { DestinationData } from "./destinationTypes";

export * from "./destinationTypes";
export * from "./indiaDestinations";

export const ALL_DESTINATIONS: Record<string, DestinationData> = {
  ...INDIA_DESTINATIONS,
};

export const getDestinationById = (id: string): DestinationData | undefined => {
  return ALL_DESTINATIONS[id];
};

export const getDestinationsByCountry = (countryId: string): DestinationData[] => {
  return Object.values(ALL_DESTINATIONS).filter(
    (dest) => dest.countryId.toLowerCase() === countryId.toLowerCase()
  );
};
