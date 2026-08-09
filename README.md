# SkyCast — Multi-Page Weather App (React)

A responsive, client-side weather dashboard built with React, React Router,
and the Open-Meteo REST API. Includes three routed pages (Home, About,
Contact), live weather lookups for multiple cities, and a °C/°F + light/dark
preference that persists in the browser's Local Storage.

## Features

- **Client-side routing** with React Router v6 — Home (`/`), About
  (`/about`), and Contact (`/contact`) render without full page reloads,
  linked from a shared `<Navbar>`.
- **Live weather** — on mount, the Home page fetches weather for a default
  city; choosing a different city from the `<select>` dropdown triggers a
  new asynchronous fetch (with in-flight request cancellation via
  `AbortController` to avoid race conditions).
- **Persistent preferences** — temperature unit (°C/°F) and theme
  (light/dark) are stored in `localStorage` through a reusable
  `useLocalStorage` hook and a shared `PreferencesContext`, so choices
  survive page refreshes and browser restarts.
- **Accessible contact form** — Name, Email, and Message fields each use an
  explicit `<label htmlFor>` / `id` pairing.
- **Responsive layout** — plain CSS with Flexbox/Grid and CSS custom
  properties for theming; usable from ~360px mobile widths up.

## Why Open-Meteo?

This project uses the [Open-Meteo Forecast API](https://open-meteo.com/en/docs)
instead of OpenWeatherMap. Open-Meteo was chosen because:

1. It is **free and requires no API key or account signup**, which keeps the
   project fully runnable out of the box for graders/reviewers.
2. It **enables CORS**, so it can be called directly from client-side
   JavaScript without a proxy server.
3. It returns current temperature, relative humidity, wind speed, and a WMO
   weather code (mapped to a human-readable condition in
   `src/services/weatherApi.js`) — everything the assignment asks for.

If you would rather use **OpenWeatherMap**, swap the implementation in
`src/services/weatherApi.js` for a call to
`https://api.openweathermap.org/data/2.5/weather` and supply your API key
via an environment variable (see below).

## Environment Variables

**None are required** for the default Open-Meteo integration — it works
with zero configuration.

If you switch to OpenWeatherMap (or another key-based provider), create a
`.env` file in the project root:

```
VITE_WEATHER_API_KEY=your_api_key_here
```

Vite exposes it in code as `import.meta.env.VITE_WEATHER_API_KEY`. Never
commit `.env` files with real keys — add `.env` to `.gitignore`.

## Project Structure

```
src/
├── components/       # Navbar, CitySelector, WeatherCard (presentational)
├── context/           # PreferencesContext (unit + theme, localStorage-synced)
├── data/               # Static city -> coordinates lookup table
├── hooks/              # useLocalStorage reusable hook
├── pages/              # Home, About, Contact route components
├── services/           # weatherApi.js — fetch wrapper for Open-Meteo
├── App.jsx             # Route definitions
├── main.jsx            # App entry point (Router + Context providers)
└── index.css           # Global styles, theming, responsive rules
```

## Local Setup

Requires [Node.js](https://nodejs.org/) 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/skycast-weather-app.git
cd skycast-weather-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

Other useful scripts:

```bash
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

## Deployment

The production build (`npm run build`) outputs static files to `dist/`,
which can be hosted on any static host (Vercel, Netlify, GitHub Pages,
Cloudflare Pages, etc.) with no server-side component required.

## Tech Stack

- React 19 (functional components + hooks)
- React Router v7 (`react-router-dom`)
- Vite (dev server / bundler)
- Open-Meteo REST API (no key required)
- Plain CSS (Flexbox/Grid, CSS custom properties)
