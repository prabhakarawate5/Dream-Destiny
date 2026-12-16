# TravelExplore

Live site: https://prabhakarawate5.github.io/Dream-Destiny/

React + Vite + Tailwind travel website.
Pushing to `main` triggers the GitHub Pages deployment workflow.

    npm install
    npm run dev       # local development
    npm run build     # creates dist/ -> upload its contents to Hostinger public_html

## Where to change things
- Package prices / durations ........ src/app/data/destinations.ts
- Pricing rules (seasons, GST, group discounts) ... src/app/data/pricing.ts
- Deal % and expiry dates ........... src/app/pages/Deals.tsx (dealConfig)
- Business name / GSTIN on receipts . src/app/data/company.ts
- Payment gateway ................... src/app/services/paymentService.ts (PAYMENT_MODE = 'demo')
- Destination photos ................ src/app/data/destinationImages.ts

## Owner panel & database
- Customer site: `/`   Owner panel: `/owner/login`
- Database setup (Supabase): see **SETUP.md**, SQL in `supabase/schema.sql`
- Connection settings: `public/config.js` (editable on the server) or `.env`
