# yFlats website

The website for **yflats.com**, a local estate agency piloting in Wolverhampton. Built with Next.js 15, React 19 and TypeScript, styled in the multicolour "Urban Bright" look (yellow, pink, blue, green and orange with bold black outlines).

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Pages

| Page | Path |
|---|---|
| Home (search tabs, latest homes, selling steps, areas) | `/` |
| Property search with filters and sorting | `/properties` |
| Property listing (gallery, key information, viewing form) | `/properties/[slug]` |
| Selling with us | `/sell` |
| Free valuation form | `/valuation` |
| Area guides and each area | `/areas`, `/areas/[slug]` |
| About, contact, saved properties | `/about`, `/contact`, `/saved` |
| Fees, privacy, terms, cookies, complaints | `/fees`, `/privacy`, `/terms`, `/cookies`, `/complaints` |

## Where to edit things

- **Business details** (phone, address, fee, company number, redress scheme): `lib/site.ts`
- **Listings**: `lib/properties.ts`. The current listings are **samples** and must be replaced with real, verified properties. Put photos in `public/photos/<ref>/` and list their paths in `photos`.
- **Area guides**: `lib/areas.ts`
- **Colours and styles**: `app/globals.css`
- **Form handling**: `app/api/enquiry/route.ts` currently only logs enquiries. Connect it to email or a CRM before launch.

Anything in `[square brackets]` is a placeholder to fill in.

## Before launch checklist

- [ ] Replace sample listings and placeholders
- [ ] Connect the enquiry form to email/CRM and add spam protection
- [ ] Add a map (Google Maps or Mapbox) on listing pages
- [ ] Legal pages reviewed (privacy, terms, cookies, complaints, fees)
- [ ] Redress scheme membership and HMRC AML registration shown in the footer
- [ ] Deploy (e.g. Vercel) and point yflats.com at it
