export default function About() {
  return (
    <section className="page about-page">
      <h1>About Weather</h1>
      <p>
        Weather is a small, client-side weather dashboard built to demonstrate
        multi-page routing, asynchronous data fetching, and persisted user
        preferences in a modern React application.
      </p>

      <h2>Build Stack</h2>
      <ul className="tech-list">
        <li>
          <strong>React 18</strong> — component-based UI library, using functional
          components and hooks (useState, useEffect, useContext).
        </li>
        <li>
          <strong>React Router v6</strong> — client-side routing between the
          Home, About, and Contact views without full page reloads.
        </li>
        <li>
          <strong>Vite</strong> — fast development server and production
          bundler.
        </li>
        <li>
          <strong>Open-Meteo REST API</strong> — free, key-free weather data
          source consumed with the native <code>fetch</code> API.
        </li>
        <li>
          <strong>Browser Local Storage</strong> — persists the user's unit
          (°C/°F) and theme (light/dark) preferences across sessions.
        </li>
        <li>
          <strong>Plain CSS</strong> — responsive layout using Flexbox/Grid and
          CSS custom properties for theming.
        </li>
      </ul>

      <h2>Architecture Notes</h2>
      <p>
        Data fetching lives in a dedicated <code>services/weatherApi.js</code>{" "}
        module so UI components stay declarative. Preferences are managed
        through a single React Context (<code>PreferencesContext</code>) backed
        by a reusable <code>useLocalStorage</code> hook, keeping state
        synchronization in one place and avoiding duplicated
        read/write logic across components.
      </p>
    </section>
  );
}
