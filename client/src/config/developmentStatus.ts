/** Atlas readiness is tracked by country so future chapters are clearly previewed. */

export const ACTIVE_CONTINENT_ID = "asia";
export const ACTIVE_COUNTRY_IDS = ["india"] as const;

export const isContinentActive = (continentId?: string): boolean => {
  if (!continentId) return false;
  return continentId.toLowerCase() === ACTIVE_CONTINENT_ID.toLowerCase();
};

export const isCountryActive = (countryId?: string): boolean => {
  if (!countryId) return false;
  return ACTIVE_COUNTRY_IDS.some((activeCountryId) => activeCountryId === countryId.toLowerCase());
};
