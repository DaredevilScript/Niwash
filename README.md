# My Links Pro

A responsive React + Tailwind CSS v4 link-in-bio page with:
- Dark/light theme toggle (preference saved in localStorage)
- Animated profile entrance, link cards, hover effects and ambient background
- Local link click counter dashboard
- Share-profile button
- Responsive mobile layout
- Reduced-motion accessibility support

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Personalize it

Open `src/App.jsx` and update:
- `profile.name`, `profile.username`, `profile.bio`, `profile.avatar`, `profile.email`
- URLs inside `socials`
- Titles, descriptions, icons and URLs inside `links`

Replace every placeholder URL before publishing.

## Analytics limitation

The click stats are intentionally local-only and saved in this browser's `localStorage`. They count clicks made on this browser, not visitors across the internet. To collect real visitor analytics across devices, connect a backend/database or an analytics service (for example, Supabase, Firebase, or a privacy-friendly analytics provider).

## Deploy

Push the project to GitHub and import the repository into Vercel. Vercel detects Vite automatically; use `npm run build` and output directory `dist`.
