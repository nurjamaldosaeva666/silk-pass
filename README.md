# silk-pass

Silk Road — a tourism atlas and trip planner for Uzbekistan (UZ / RU / EN). React + Vite + TypeScript, no backend.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # type check + production build in dist/
```

The app uses client-side routing: a host must serve `index.html` for unknown paths.

## Content

- `src/data/places.json` — heritage records with sources. RU/EN texts are translations that need review.
- `src/data/images.json`, `public/images/` — Wikimedia Commons photos with author and licence.
- `src/data/services.ts` — service statuses. Do not mark anything available until it works end to end.
- `src/i18n/strings.ts` — interface texts.

## Before public launch

- Expert review of historical texts, and re-check of source links.
- Check each photo really shows its site and its licence terms are met.
- Not included: map (no verified coordinates), payments, booking, eSIM, AI assistant, partner form, contacts.
