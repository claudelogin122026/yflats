import type { Color } from './site';

export type Tenure = 'Freehold' | 'Leasehold' | 'Share of freehold';
export type PropertyType = 'House' | 'Flat' | 'Bungalow';
export type Status = 'For sale' | 'Sold STC' | 'Under offer';

export interface Property {
  slug: string;
  ref: string;
  title: string;
  street: string;
  area: string; // matches an Area slug
  postcode: string;
  price: number; // in pounds
  priceQualifier: 'Guide price' | 'Offers in the region of' | 'Offers over' | 'Fixed price';
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  receptions: number;
  sizeSqFt?: number;
  tenure: Tenure;
  councilTaxBand: string;
  epc: string;
  status: Status;
  tag?: 'New' | 'Reduced';
  addedDays: number;
  color: Color; // placeholder photo colour until real photos are added
  summary: string;
  description: string;
  features: string[];
  // Material information (check with the seller and documents before publishing)
  material: {
    parking: string;
    heating: string;
    broadband: string;
    floodRisk: string;
    chain: string;
    garden: string;
    construction: string;
    lease?: { yearsRemaining: string; groundRent: string; serviceCharge: string };
  };
  photos: string[]; // paths under /public, e.g. '/photos/yf-0001/1.jpg'
  sample: true | false;
}

// SAMPLE LISTINGS – replace with real, verified listings before launch.
export const properties: Property[] = [
  {
    slug: 'tettenhall-3-bed-semi-detached-house',
    ref: 'YF-0001',
    title: '3 bed semi-detached house',
    street: '[Street name]',
    area: 'tettenhall',
    postcode: 'WV6',
    price: 265000,
    priceQualifier: 'Guide price',
    type: 'House',
    bedrooms: 3,
    bathrooms: 1,
    receptions: 2,
    sizeSqFt: 980,
    tenure: 'Freehold',
    councilTaxBand: 'C',
    epc: 'C',
    status: 'For sale',
    tag: 'New',
    addedDays: 0,
    color: 'blue',
    summary: 'Extended family home with a south-facing garden and driveway.',
    description:
      '[Property description written by your team: layout, condition, recent improvements, garden, parking and what is nearby.]',
    features: ['Extended kitchen-diner', 'South-facing rear garden', 'Driveway parking', 'Close to local schools'],
    material: {
      parking: 'Driveway',
      heating: 'Gas central heating',
      broadband: '[Check Ofcom checker]',
      floodRisk: '[Check GOV.UK flood map]',
      chain: '[Seller to confirm]',
      garden: 'Rear garden',
      construction: 'Standard brick',
    },
    photos: [],
    sample: true,
  },
  {
    slug: 'city-centre-2-bed-apartment',
    ref: 'YF-0002',
    title: '2 bed apartment',
    street: '[Street name]',
    area: 'city-centre',
    postcode: 'WV1',
    price: 145000,
    priceQualifier: 'Offers in the region of',
    type: 'Flat',
    bedrooms: 2,
    bathrooms: 1,
    receptions: 1,
    sizeSqFt: 650,
    tenure: 'Leasehold',
    councilTaxBand: 'A',
    epc: 'B',
    status: 'For sale',
    tag: 'Reduced',
    addedDays: 3,
    color: 'pink',
    summary: 'Second-floor apartment near the station with allocated parking.',
    description: '[Property description written by your team.]',
    features: ['Walk to Wolverhampton station', 'Allocated parking space', 'Open-plan living', 'Lift access'],
    material: {
      parking: 'Allocated space',
      heating: 'Electric',
      broadband: '[Check Ofcom checker]',
      floodRisk: '[Check GOV.UK flood map]',
      chain: '[Seller to confirm]',
      garden: 'None',
      construction: 'Standard',
      lease: { yearsRemaining: '[Years]', groundRent: '£[Amount] per year', serviceCharge: '£[Amount] per year' },
    },
    photos: [],
    sample: true,
  },
  {
    slug: 'penn-4-bed-detached-house',
    ref: 'YF-0003',
    title: '4 bed detached house',
    street: '[Street name]',
    area: 'penn',
    postcode: 'WV4',
    price: 410000,
    priceQualifier: 'Offers over',
    type: 'House',
    bedrooms: 4,
    bathrooms: 2,
    receptions: 2,
    sizeSqFt: 1450,
    tenure: 'Freehold',
    councilTaxBand: 'E',
    epc: 'C',
    status: 'For sale',
    tag: 'New',
    addedDays: 7,
    color: 'green',
    summary: 'Spacious detached home with en-suite and double garage.',
    description: '[Property description written by your team.]',
    features: ['Principal bedroom with en-suite', 'Double garage', 'Large landscaped garden', 'Quiet cul-de-sac'],
    material: {
      parking: 'Double garage and driveway',
      heating: 'Gas central heating',
      broadband: '[Check Ofcom checker]',
      floodRisk: '[Check GOV.UK flood map]',
      chain: '[Seller to confirm]',
      garden: 'Front and rear gardens',
      construction: 'Standard brick',
    },
    photos: [],
    sample: true,
  },
  {
    slug: 'wednesfield-2-bed-terraced-house',
    ref: 'YF-0004',
    title: '2 bed terraced house',
    street: '[Street name]',
    area: 'wednesfield',
    postcode: 'WV11',
    price: 150000,
    priceQualifier: 'Guide price',
    type: 'House',
    bedrooms: 2,
    bathrooms: 1,
    receptions: 1,
    tenure: 'Freehold',
    councilTaxBand: 'A',
    epc: 'D',
    status: 'Sold STC',
    addedDays: 14,
    color: 'orange',
    summary: 'Ideal first home close to shops and canal walks.',
    description: '[Property description written by your team.]',
    features: ['Close to Wednesfield High Street', 'Rear courtyard garden', 'Ideal first home'],
    material: {
      parking: 'On-street',
      heating: 'Gas central heating',
      broadband: '[Check Ofcom checker]',
      floodRisk: '[Check GOV.UK flood map]',
      chain: '[Seller to confirm]',
      garden: 'Rear courtyard',
      construction: 'Standard brick',
    },
    photos: [],
    sample: true,
  },
  {
    slug: 'compton-3-bed-bungalow',
    ref: 'YF-0005',
    title: '3 bed detached bungalow',
    street: '[Street name]',
    area: 'compton',
    postcode: 'WV3',
    price: 335000,
    priceQualifier: 'Offers in the region of',
    type: 'Bungalow',
    bedrooms: 3,
    bathrooms: 1,
    receptions: 1,
    tenure: 'Freehold',
    councilTaxBand: 'D',
    epc: 'D',
    status: 'For sale',
    addedDays: 10,
    color: 'yellow',
    summary: 'Detached bungalow on a generous plot, no onward chain.',
    description: '[Property description written by your team.]',
    features: ['Generous corner plot', 'Conservatory', 'Garage', 'Near Compton village'],
    material: {
      parking: 'Garage and driveway',
      heating: 'Gas central heating',
      broadband: '[Check Ofcom checker]',
      floodRisk: '[Check GOV.UK flood map]',
      chain: '[Seller to confirm]',
      garden: 'Wraparound garden',
      construction: 'Standard brick',
    },
    photos: [],
    sample: true,
  },
  {
    slug: 'bilston-1-bed-flat',
    ref: 'YF-0006',
    title: '1 bed flat',
    street: '[Street name]',
    area: 'bilston',
    postcode: 'WV14',
    price: 85000,
    priceQualifier: 'Fixed price',
    type: 'Flat',
    bedrooms: 1,
    bathrooms: 1,
    receptions: 1,
    tenure: 'Leasehold',
    councilTaxBand: 'A',
    epc: 'C',
    status: 'Under offer',
    addedDays: 21,
    color: 'blue',
    summary: 'Ground-floor flat near the Metro, ideal for investors.',
    description: '[Property description written by your team.]',
    features: ['Near West Midlands Metro stop', 'Ground floor', 'Investor opportunity'],
    material: {
      parking: 'Communal',
      heating: 'Electric',
      broadband: '[Check Ofcom checker]',
      floodRisk: '[Check GOV.UK flood map]',
      chain: '[Seller to confirm]',
      garden: 'Communal gardens',
      construction: 'Standard',
      lease: { yearsRemaining: '[Years]', groundRent: '£[Amount] per year', serviceCharge: '£[Amount] per year' },
    },
    photos: [],
    sample: true,
  },
];

export function getProperty(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function formatPrice(n: number) {
  return '£' + n.toLocaleString('en-GB');
}

export function addedLabel(days: number) {
  if (days === 0) return 'Added today';
  if (days === 1) return 'Added yesterday';
  if (days < 7) return `Added ${days} days ago`;
  const w = Math.round(days / 7);
  return `Added ${w} week${w > 1 ? 's' : ''} ago`;
}
