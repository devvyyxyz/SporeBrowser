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
├── vite.config.js
├── src/
│   ├── main.jsx          # React entry point
│   ├── App.jsx           # Router setup and layout
│   ├── index.css         # Global styles and CSS variables
│   ├── assets/
│   │   ├── images/       # Image assets (PNG, JPG, etc.)
│   │   ├── backgrounds/  # Background textures and wallpapers
│   │   ├── icons/        # Iconography and favicon
│   │   └── banners/      # Banner and hero artwork
│   ├── components/
│   │   ├── Navbar.jsx    # Sticky navigation with mobile menu
│   │   ├── Footer.jsx    # Site footer
│   │   ├── Hero.jsx      # Homepage hero section
│   │   └── Card.jsx      # Reusable card component
│   └── pages/
│       ├── Home.jsx      # Landing page
│       ├── About.jsx     # About page
│       ├── Projects.jsx  # Projects showcase
│       └── Contact.jsx   # Contact form page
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
