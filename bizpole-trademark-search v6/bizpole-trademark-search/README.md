# Bizpole – Trademark Search landing (React + Vite + GSAP + Lenis)

    npm install
    npm run dev      # http://localhost:5173/?brand=Petjoy&utm_source=meta
    npm run build

- Search + results are mocked in `src/lib/mock.js` (replace `searchTrademarks` with the real API).
- Lead POST: set `VITE_LEAD_ENDPOINT` (JSON: name, phone, brand, page, utm_*/fbclid). Unset = mock success.
- Tracking: `src/lib/track.js` fires Meta Pixel (`Search`, `Lead`, `ViewContent`, custom `ModalOpened`/`ModalAbandoned`/`LeadError`) and pushes `tm_*` events to `dataLayer`. Install the base Pixel/GTM snippet in `index.html`.
- Lenis + GSAP ScrollTrigger are wired in `src/hooks/useSmoothScroll.js`; reduced-motion is respected.

Note: open it through `npm run dev` (or `npm run preview` after `npm run build`), not by double-clicking index.html — the browser blocks module scripts on file://.
