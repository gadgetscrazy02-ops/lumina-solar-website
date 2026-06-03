# Lumina Solar — Static React SPA

Premium solar energy company website for a Mumbai-based provider.

Stack: **Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion + React Router**.
Fully static — no backend, no server functions, no SSR.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build      # outputs static files to ./dist
npm run preview    # preview the production build locally
```

## Deploy to Vercel

This is a static SPA. On Vercel use:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

`vercel.json` already includes a SPA rewrite so client-side routes resolve on refresh.
No environment variables or server configuration required.
