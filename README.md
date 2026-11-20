# NaijaWatch

Progressive Web App for Nigerian citizens to report crimes, corruption, and emergencies in real time.

## Run locally

```bash
cd NaijaWatch
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

Production build (minified assets):

```bash
npm run build
npm run preview
```

## What is included

- React + Vite + Tailwind CSS
- PWA manifest and service worker (`public/sw.js`) for offline caching
- Dark green Nigeria theme with a dark/light toggle on every page
- Report form (text, JPEG/PNG, MP4) with simulated authenticity checks
- Comments and true/false verification for signed-in users
- Chart.js stats and filter by Nigerian state
- In-app (and optional browser) notification simulation
- Basic user-to-user and user-to-agency messaging
- Fake-news warning under the report form

Posts are stored in `localStorage` so the app works without a backend. Replace that layer when you connect a real API.

Demo account: `adaobi@example.com` / `demo1234`
