import { NavLink } from "react-router-dom";
import { usePreferences } from "../context/PreferencesContext";

export default function Navbar() {
  const { theme, toggleTheme } = usePreferences();

  const linkClass = ({ isActive }) => "nav-link" + (isActive ? " nav-link--active" : "");

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo" aria-hidden="true">⛅</span>
        <span>Weather</span>
      </div>

      <nav className="navbar__links" aria-label="Primary navigation">
        <NavLink to="/" className={linkClass} end>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          Contact
        </NavLink>
      </nav>

      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle dark and light theme"
      >
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </header>
  );
}
