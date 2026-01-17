// List of cities for the state (currently Florida)
// Cities are stored in URL-friendly format (lowercase, hyphenated)
// Display names are generated from the slug

export const CITIES = [
  'jacksonville',
  'miami',
  'tampa',
  'orlando',
  'st-petersburg',
  'hialeah',
  'port-st-lucie',
  'cape-coral',
  'tallahassee',
  'fort-lauderdale',
  'pembroke-pines',
  'hollywood',
  'miramar',
  'gainesville',
  'coral-springs',
  'miami-gardens',
  'clearwater',
  'palm-bay',
  'pompano-beach',
  'west-palm-beach',
  'lakeland',
  'davie',
  'miami-beach',
  'sunrise',
  'boca-raton',
  'deltona',
  'plantation',
  'largo',
  'melbourne',
  'palm-coast',
  'deerfield-beach',
  'boynton-beach',
  'lauderhill',
  'weston',
  'fort-myers',
  'kissimmee',
  'homestead',
  'tamarac',
  'delray-beach',
  'daytona-beach',
  'north-miami',
  'wellington',
  'north-port',
  'jupiter',
  'ocala',
  'sanford',
  'margate',
  'coconut-creek',
  'bradenton',
  'winter-haven',
  'apopka',
  'titusville',
  'venice',
  'north-miami-beach',
  'pensacola',
  'clermont',
  'cutler-bay',
  'altamonte-springs',
  'greenacres',
  'ormond-beach',
  'ocoee',
  'hallandale-beach',
  'winter-garden',
  'aventura',
  'palm-beach-gardens',
  'riverview',
  'coral-gables',
  'doral',
  'lake-worth-beach',
  'estero',
  'cooper-city',
  'new-smyrna-beach',
  'royal-palm-beach',
  'st-cloud',
  'maitland',
  'key-west',
  'sebastian',
  'cocoa',
  'panama-city',
  'naples',
  'bonita-springs',
  'marco-island',
  'fernandina-beach',
  'port-orange',
  'crestview',
  'brooksville',
  'palmetto',
  'haines-city',
  'fort-pierce',
  'zephyrhills',
  'dunedin',
  'mount-dora',
  'tarpon-springs',
  'eustis',
  'niceville',
  'milton',
  'lady-lake',
  'pace',
  'immokalee',
  'callaway',
] as const;

export type CitySlug = typeof CITIES[number];

// Helper function to convert city slug to display name
export function citySlugToDisplay(citySlug: string): string {
  // Handle special cases first
  const specialCases: Record<string, string> = {
    'st-petersburg': 'St. Petersburg',
    'st-cloud': 'St. Cloud',
    'port-st-lucie': 'Port St. Lucie',
  };

  if (specialCases[citySlug]) {
    return specialCases[citySlug];
  }

  // Regular conversion
  return citySlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// Helper function to convert display name to slug
export function cityDisplayToSlug(displayName: string): string {
  return displayName
    .toLowerCase()
    .replace(/\./g, '') // Remove periods
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}
