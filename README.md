# عنوان النظافة — Next.js Project

## Setup
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Notes
- Dark mode: component uses React state. To persist across visits, add the
  localStorage effect shown commented at the bottom of
  components/OnwanLandingPage.jsx.
- Images: currently hotlinked from images.pexels.com with automatic fallback
  (SmartImage component). Replace with your own licensed/local photography
  before launch, or swap SmartImage's <img> for next/image.
- framer-motion is listed in package.json; the component currently uses CSS
  transitions/keyframes for all motion. Swap in framer-motion primitives if
  you want that exact API.
- Replace SITE_URL in app/layout.tsx with your real production domain.
- Replace the WhatsApp number / phone number constants in
  components/OnwanLandingPage.jsx if they change.
