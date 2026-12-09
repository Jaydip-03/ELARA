import type { Destination } from "../types/destination";
import { apiUrl } from "../config/api";

interface DestinationsResponse {
  success: boolean;
  count: number;
  data: Destination[];
}

export const getDestinations = async (): Promise<Destination[]> => {
  const response = await fetch(apiUrl("/api/destinations"));

  if (!response.ok) {
    throw new Error("Failed to fetch destinations");
  }

  const result: DestinationsResponse = await response.json();

  return result.data;
};
