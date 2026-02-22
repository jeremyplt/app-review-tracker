# App Review Tracker 📱

Track and analyze App Store reviews for your mobile apps.

## Features
- Real-time App Store review fetching via RSS feed
- Average rating, distribution chart, total count
- Filter by star rating
- Search by keyword
- Dark mode UI

## Setup
```bash
npm install
cp .env.example .env.local  # Set your APP_STORE_ID
npm run dev
```

## Deploy to Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/jeremyplt/app-review-tracker)

## Configuration
Set `APP_STORE_ID` environment variable to your app's App Store ID.
Default: `1614953101` (Shinobi Japanese)
