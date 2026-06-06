# Mirhadi Global Services

Premium corporate website for Mirhadi Global Services (SMC-Private) Limited.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- React Hook Form + Zod
- Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint

## Configuration

All company information is centralized in `src/config/site.ts`. Services, navigation, legal content, theme, and animations live under `src/config/`.

## Pages

- `/` — Home
- `/about` — About
- `/services` — Services grid
- `/services/[slug]` — Service detail pages
- `/contact` — Contact
- `/terms`, `/privacy`, `/disclaimer` — Legal
