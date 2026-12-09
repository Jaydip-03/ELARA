export * from "./countries/types";
import type { CountryData } from "./countries/types";
import { ASIA_COUNTRIES } from "./countries/asiaCountries";
import { AFRICA_COUNTRIES } from "./countries/africaCountries";
import { EUROPE_COUNTRIES } from "./countries/europeCountries";
import { AMERICAS_COUNTRIES } from "./countries/americasCountries";
import { INDIAN_OCEAN_COUNTRIES } from "./countries/indianOceanCountries";

export const COUNTRIES_DATA: Record<string, CountryData> = {
  ...ASIA_COUNTRIES,
  ...AFRICA_COUNTRIES,
  ...EUROPE_COUNTRIES,
  ...AMERICAS_COUNTRIES,
  ...INDIAN_OCEAN_COUNTRIES,
};
