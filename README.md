# SporeBrowser Template

A clean, modern React template site built with Vite, React Router, and Lucide React. Features a dark theme, client-side routing, responsive navigation, and reusable components.

## Features

- ⚡ **Vite** — instant dev server and fast production builds
- ⚛️ **React 18** — modern React with functional components and hooks
- 🧩 **React Router DOM** — client-side routing with multiple pages
- 🎨 **Dark theme** — CSS variables for easy theming
- 📱 **Responsive** — mobile-first design with collapsible nav
- 🔧 **Reusable components** — Navbar, Footer, Hero, Card, and more
- 🎯 **Pages** — Home, About, Projects, Contact

## Project Structure

```
spore-browser-template/
├── index.html
├── package.json
├── vite.config.ts          # Vite config (dev GitHub proxy)
├── vitest.config.ts        # Vitest config
├── tsconfig.json           # TypeScript config (strict)
├── src/
│   ├── main.tsx            # React entry point
│   ├── App.tsx             # Router setup and layout
│   ├── api/                # Data-access layer (no UI)
│   │   ├── types.ts        # Shared API types (Mod, Creation, ...)
│   │   ├── mods.ts         # GitHub-backed mod fetching + ModInfo.xml parsing
│   │   ├── creations.ts    # Sporepedia creations API (currently mock-backed)
│   │   └── index.ts        # Barrel exports
│   ├── hooks/              # React hooks for data fetching
│   │   ├── useMods.ts
│   │   └── useCreations.ts
│   ├── components/
│   │   ├── mods/           # Split Mods UI (ModCard, DownloadDialog, Filters, List, container)
│   │   └── creations/      # Split Creations UI (Card, Filters, container)
│   ├── styles/             # Extracted CSS (global, layout, components, mods, creations, blog, footer, pages)
│   ├── pages/              # Route pages
│   └── test/               # Vitest setup
```

## Testing & Typecheck

```bash
npm install
npm run typecheck   # tsc --noEmit
npm run test        # vitest run
npm run lint        # eslint
```

## Getting Started

### Prerequisites

Node.js (v18+) and npm are required.

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`.

### Build for production

```bash
npm run build
```

Output goes to the `dist/` directory.

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Sporepedia data

The `/sporepedia` and `/creations` pages fetch community creations from `https://www.spore.com/rest/assets/search/...`.

During development, the Vite dev server proxies Spore API requests through `/spore-api` (no extra config needed).

For production, set `VITE_SPORE_API_URL` to a CORS proxy that forwards to `https://www.spore.com`. The previous default (`corsproxy.io`) now returns 403, so a proxy is required:

```bash
VITE_SPORE_API_URL=https://your-cors-proxy.com/?https://www.spore.com npm run build
```

If `VITE_SPORE_API_URL` is not set in production, the app falls back to `https://www.spore.com` directly, which may be blocked by CORS in the browser.

## Mods data

The `/mods` page queries GitHub for repositories tagged `spore-mod`, reads each repository's `ModInfo.xml`, and lists the latest non-prerelease `.sporemod` or `.package` release. Results are cached in `localStorage` for 10 minutes.

During development, the Vite dev server proxies GitHub API requests through `/github-api` and injects a token from `GITHUB_TOKEN` when it is set:

```bash
GITHUB_TOKEN=github_pat_xxx npm run dev
```

For production, set `VITE_GITHUB_API_URL` to a proxy that injects a token. Unauthenticated GitHub API requests are limited to 60 per hour, so a proxy or token is needed for a large public listing.

## Customization

- **Colors**: Edit the CSS variables in `src/index.css` (`--bg`, `--surface`, `--accent`, etc.)
- **Navigation**: Update the `links` array in `src/components/Navbar.jsx`
- **Pages**: Add new pages in `src/pages/` and register routes in `src/App.jsx`
- **Assets**: Drop files into `src/assets/` — `images/`, `backgrounds/`, `icons/`, or `banners/` — and import them in components (favicon.ico is wired up in `index.html`)

## License

MIT
