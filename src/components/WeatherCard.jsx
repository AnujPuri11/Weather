import { usePreferences, toDisplayTemp } from "../context/PreferencesContext";

export default function WeatherCard({ cityName, weather, loading, error }) {
  const { unit, toggleUnit } = usePreferences();

  if (loading) {
    return (
      <div className="weather-card weather-card--loading" role="status">
        <p>Loading weather for {cityName}…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card weather-card--error" role="alert">
        <p>Couldn't load weather for {cityName}.</p>
        <p className="weather-card__error-detail">{error}</p>
      </div>
    );
  }

  if (!weather) return null;

  const displayTemp = toDisplayTemp(weather.temperatureC, unit);

  return (
    <div className="weather-card">
      <div className="weather-card__header">
        <h2>{cityName}</h2>
        <button type="button" className="unit-toggle" onClick={toggleUnit}>
          Show in °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      <p className="weather-card__temp">
        {displayTemp.toFixed(1)}°{unit}
      </p>
      <p className="weather-card__conditions">{weather.conditions}</p>

      <dl className="weather-card__metrics">
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Wind speed</dt>
          <dd>{weather.windSpeed} km/h</dd>
        </div>
        <div>
          <dt>Observed at</dt>
          <dd>{weather.observedAt?.replace("T", " ")}</dd>
        </div>
      </dl>
    </div>
  );
}

