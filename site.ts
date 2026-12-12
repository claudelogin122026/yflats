// Business details shown across the site.
// Replace every [BRACKETED] value before launch.
export const site = {
  name: 'yFlats',
  domain: 'yflats.com',
  url: 'https://yflats.com',
  email: 'hello@yflats.com',
  phone: '[Phone number]',
  address: '[Office address], Wolverhampton [Postcode]',
  companyName: 'yFlats Ltd',
  companyNumber: '[Company number]',
  redressScheme: '[Redress scheme name]',
  redressMembership: '[Membership number]',
  sellingFee: '[YOUR FEE]',
  responseTime: '[X hours]',
};

export const colors = ['yellow', 'pink', 'blue', 'green', 'orange'] as const;
export type Color = (typeof colors)[number];
