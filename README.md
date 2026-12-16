# Kettle & Crumb · demo café website

A demo website for a neighbourhood café in Pune, built to show café owners what a modern
site can do for them. **Kettle & Crumb is not a real business.**

Built by [Saurabh Builds](https://saurabhbuilds.co.in/work-with-me).

## What it does

- **Menu** with categories, veg / egg / non-veg marks, search and a veg-only filter
- **Order from the table:** add items, then send the order to the café's WhatsApp with the
  table number and kitchen notes. No app, no login, no delivery-app commission.
- **Table QR codes** (`/qr`): print one card per table; each opens `/menu?table=N`
- **Book a table:** date, time, guests and occasion, sent to WhatsApp for confirmation
- **Offers & events**, the space, opening hours, directions, call and Instagram links
- Mobile-first, accessible (keyboard, screen-reader labels, reduced motion), fonts bundled

## Rebrand it for a real café

Everything brand-specific lives in three places:

| What | Where |
|---|---|
| Name, phone, WhatsApp, address, hours, Instagram | `.env.local` (see `.env.example`) |
| Menu items and prices | `src/data/menuData.ts` |
| Photos (with credits) | `public/photos/` + `src/data/photos.ts` |

Set `NEXT_PUBLIC_IS_DEMO=false` to remove the demo banner and allow search engines.

## Run it

```bash
npm install
npm run dev
```

## Credits

Started from [Restaurant-Template](https://github.com/jonathanrao99/Restaurant-Template) by
jonathanrao99 (MIT). Rebranded as a café and rebuilt: new pages, design, menu and features
(QR table ordering, WhatsApp order cart, table booking). The original template's photos and
fonts were removed. Photo credits are listed on `/credits`.
