# Supreme Multi Speciality Hospital: website

Vite + React 18 + Tailwind CSS v3 + Framer Motion + Lucide React. English only. Outfit font (self-hosted via Fontsource).

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # test the build on your LAN (open on a real Android phone)
```
Node 18+.

## Where to edit content
Everything is in `src/data/hospital.js`: contact numbers, doctors, departments, FAQ, packages, reviews, placeholders.
- Hospital timings / parking / ambulance: `hospital.opdTimings`, `visitingHours`, `parking`, `ambulance`
- Google reviews link: `hospital.googleReviewsUrl` (link appears automatically when set)
- Real reviews: add `{ name, rating, text }` objects to `reviews` (carousel appears automatically)
- Doctor experience / visiting days: edit the `.map()` default or set per doctor
- Colours: `tailwind.config.js` (tokens)

## Project structure
```
supreme-hospital/
├─ index.html              meta, preload of hero image, Hospital JSON-LD
├─ package.json, vite.config.js, tailwind.config.js, postcss.config.js
├─ public/
│  ├─ supreme-hospital-logo.png  hospital logo and favicon
│  ├─ images/              responsive WebP (480/800/1200) + building-sign 595/1190
└─ src/
   ├─ main.jsx, App.jsx, index.css, lib.js
   ├─ data/hospital.js     ALL content (single source of truth)
   ├─ data/images.json     image dimensions/widths (for srcset, no layout shift)
   └─ components/
      Navbar, MobileBar, Hero, QuickInfo, Departments, Doctors, WhyUs, Journey,
      Insurance, Packages, Reviews, FAQ, AppointmentForm, Location, Footer, Logo, ui
```

## Integrations still to connect
- Booking is frontend-only (prefilled email to somshekarb001@gmail.com, or WhatsApp). For real confirmations add a backend/form service.
- Optionally use a hosted newsletter service instead of the mailto subscribe.
- Map is an address-search embed; swap for the exact Place embed URL from Google Maps > Share > Embed.
