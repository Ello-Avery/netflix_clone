# Netflix Clone

A Netflix-inspired streaming UI built with React, TypeScript, and Tailwind CSS. Powered by the TMDB (The Movie Database) API.

## Features

- Welcome landing page with sign-in flow
- Browsable home page with categorized media galleries:
  - Top Rated Movies & Popular Series
  - Hollywood Movies, Action & Adventure, Sci-Fi Worlds
  - Crime & Thrillers, Horror, Rom-Coms, Comedy
  - 30-Minute Laughs (short-form TV), Documentary Series, Animated & Family
- Featured content carousel
- Lazy-loaded pages with a page loader fallback
- React Context for shared media state across the app

## Tech Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev) — dev server and bundler
- [Tailwind CSS 4](https://tailwindcss.com)
- [React Router 7](https://reactrouter.com)
- [Lucide React](https://lucide.dev) — icons
- [TMDB API](https://developer.themoviedb.org/docs) — movie & TV data

## Getting Started

### Prerequisites

- Node.js 18+
- A free [TMDB API key](https://www.themoviedb.org/settings/api)

### Installation

```bash
npm install
```

### Environment Variables

`.env` is excluded from version control. After cloning, create it manually in the project root:

```env
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_TOKEN=your_tmdb_bearer_token_here
```

Get your bearer token from [TMDB → Settings → API](https://www.themoviedb.org/settings/api). Use the **API Read Access Token (v4 auth)**, not the v3 API key.

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── api/          # TMDB fetch wrapper
├── components/   # Shared UI components (Header, Footer, Carousel, MovieCard, etc.)
├── context/      # MediaContext + MediaProvider for global media state
├── data/         # Gallery definitions (categories + TMDB endpoints)
├── hooks/        # Custom hooks
├── pages/        # Route-level pages (Welcome, SignIn, Home)
├── types/        # TypeScript types
└── ui/           # Low-level UI primitives (Button)
```
