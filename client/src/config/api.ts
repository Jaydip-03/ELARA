const rawBase = (import.meta.env.VITE_API_URL as string | undefined) || "";

export const API_BASE_URL = rawBase.replace(/\/$/, "");

export const apiUrl = (path: string): string => {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalized}`;
};
