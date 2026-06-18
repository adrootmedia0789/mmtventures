# MMT Ventures — Pet Travel Agency Website

Bilingual (English / Spanish) flight search site for **MMT VENTURES, LLC** with **search + phone booking**.

- **Domain:** mmtventure.com
- **Email:** marketing@mmtventure.com

## Quick start

```bash
cd mmtventure
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/es](http://localhost:3000/es).

## Deploy to Vercel

1. Push this folder to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Set root directory to `mmtventure`
4. Add environment variables (see below)
5. Deploy
6. Point `mmtventure.com` DNS to Vercel

## Flight APIs (Amadeus alternatives)

The site works **without any API key** using demo results. Add one of these free options for live prices:

### Option 1: Kiwi.com Tequila (recommended)

1. Register at [tequila.kiwi.com](https://tequila.kiwi.com/)
2. Create an app and copy your API key
3. Add to Vercel / `.env.local`:

```
KIWI_API_KEY=your_key_here
```

### Option 2: Travelpayouts (affiliate)

1. Register at [travelpayouts.com](https://www.travelpayouts.com/)
2. Get your API token from the dashboard
3. Add:

```
TRAVELPAYOUTS_TOKEN=your_token_here
```

### Provider priority

1. Kiwi (if `KIWI_API_KEY` is set)
2. Travelpayouts (if `TRAVELPAYOUTS_TOKEN` is set)
3. Demo/mock data (always works)

## Configuration

Edit `src/lib/site-config.ts` for:

- Phone number (update `phone` and `phoneTel`)
- Address, email, promo code

## Brand colors (pet travel)

| Color | Hex | Use |
|-------|-----|-----|
| Forest green | `#2D6A4F` | Primary / logo |
| Sage | `#40916C` | Secondary |
| Mint | `#95D5B2` | Accents |
| Coral | `#F4A261` | CTAs |
| Cream | `#F8FAF5` | Background |

## Pages

- `/en` `/es` — Home with flight search
- `/en/search` — Results + **Book by Phone**
- `/en/about` `/en/contact` `/en/blog`
- Legal: privacy, terms, refund, cancellation, disclaimer
