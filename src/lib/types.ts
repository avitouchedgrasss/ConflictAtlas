export interface CountryInfo {
  code: string;
  name: string;
  region: string;
  flag: string;
  lat: number;
  lon: number;
}

/** Lightweight conflict record for the interactive map + timeline. */
export interface AtlasConflict {
  id: number;
  slug: string;
  name: string;
  category: string;
  status: string;
  region: string;
  startYear: number;
  endYear: number | null;
  intensity: number;
  summary: string;
  featured: boolean;
  countryCodes: string[];
  primaryCodes: string[];
}

export interface AtlasEvent {
  year: number;
  date: string | null;
  title: string;
  description: string | null;
}

export interface AtlasParty {
  name: string;
  type: string;
  side: string;
}

export interface AtlasReference {
  source: string;
  url: string | null;
}

/** Full conflict record for detail pages. */
export interface DetailConflict {
  id: number;
  slug: string;
  name: string;
  category: string;
  status: string;
  region: string;
  startYear: number;
  endYear: number | null;
  intensity: number;
  overview: string;
  summary: string;
  humanitarianImpact: string | null;
  peaceEfforts: string | null;
  casualties: string | null;
  displaced: string | null;
  featured: boolean;
  countries: (CountryInfo & { role: string })[];
  events: AtlasEvent[];
  parties: AtlasParty[];
  references: AtlasReference[];
}

export interface ConflictListItem {
  slug: string;
  name: string;
  category: string;
  status: string;
  region: string;
  startYear: number;
  endYear: number | null;
  intensity: number;
  summary: string;
  featured: boolean;
  countryFlags: string[];
}

export interface MunProfile {
  numericCode: string;
  foreignPolicy: string;
  strategicInterests: string | null;
  allies: string | null;
  rivals: string | null;
  organizations: string | null;
  recentActions: string | null;
  summary: string | null;
  country?: CountryInfo;
}
