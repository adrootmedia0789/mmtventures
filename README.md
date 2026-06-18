# MMT Ventures — Flight Booking Website

Bilingual (English / Spanish) flight search site for **MMT VENTURES, LLC** with search + phone booking. Optimized for Google Ads compliance.

- **Domain:** mmtventure.com
- **Email:** marketing@mmtventure.com
- **Phone:** +1 (866) 447-6150

## Quick start

```bash
cd mmtventure
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/es](http://localhost:3000/es).

## Google Ads compliance features

- Cookie consent banner
- Privacy Policy with advertising disclosure
- Cookie Policy page
- Terms, Refund, Cancellation, Disclaimer pages
- Business contact info in footer on every page
- Price disclaimers on search results
- Organization JSON-LD structured data
- `sitemap.xml` and `robots.txt`

## Deploy to Vercel

1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add env vars if using live flight APIs
4. Connect domain `mmtventure.com`

## Flight APIs (optional)

```
KIWI_API_KEY=your_key_here
TRAVELPAYOUTS_TOKEN=your_token_here
```

Sign up: [tequila.kiwi.com](https://tequila.kiwi.com/) or [travelpayouts.com](https://www.travelpayouts.com/)

## Configuration

Edit `src/lib/site-config.ts` for phone, address, email, promo code.
