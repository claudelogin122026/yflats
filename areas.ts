import type { Color } from './site';

export interface Area {
  slug: string;
  name: string;
  postcodes: string;
  color: Color;
  intro: string; // replace with your own local knowledge
}

export const areas: Area[] = [
  { slug: 'city-centre', name: 'City Centre', postcodes: 'WV1, WV2', color: 'pink', intro: '[Write a short guide: transport, shops, typical homes and who it suits.]' },
  { slug: 'tettenhall', name: 'Tettenhall', postcodes: 'WV6', color: 'blue', intro: '[Write a short guide for Tettenhall.]' },
  { slug: 'penn', name: 'Penn', postcodes: 'WV3, WV4', color: 'green', intro: '[Write a short guide for Penn.]' },
  { slug: 'wednesfield', name: 'Wednesfield', postcodes: 'WV10, WV11', color: 'orange', intro: '[Write a short guide for Wednesfield.]' },
  { slug: 'bilston', name: 'Bilston', postcodes: 'WV14', color: 'yellow', intro: '[Write a short guide for Bilston.]' },
  { slug: 'whitmore-reans', name: 'Whitmore Reans', postcodes: 'WV1, WV6', color: 'pink', intro: '[Write a short guide for Whitmore Reans.]' },
  { slug: 'compton', name: 'Compton', postcodes: 'WV3, WV6', color: 'blue', intro: '[Write a short guide for Compton.]' },
  { slug: 'codsall', name: 'Codsall', postcodes: 'WV8', color: 'green', intro: '[Write a short guide for Codsall.]' },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
