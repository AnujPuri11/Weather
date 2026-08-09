import { useEffect, useState } from "react";
import {
  usePreferences,
  toDisplayTemp,
} from "../context/PreferencesContext";

function getWeatherEmoji(condition) {
  if (!condition) {
    return "🌤️";
  }

  const text = condition.toLowerCase();

  if (
    text.includes("thunder") ||
    text.includes("storm")
  ) {
    return "⛈️";
  }

  if (
    text.includes("rain") ||
    text.includes("drizzle") ||
    text.includes("shower")
  ) {
    return "🌧️";
  }

  if (
    text.includes("snow") ||
    text.includes("sleet") ||
    text.includes("ice")
  ) {
    return "❄️";
  }

  if (
    text.includes("fog") ||
    text.includes("mist")
  ) {
    return "🌫️";
  }

  if (
    text.includes("overcast") ||
    text.includes("cloudy") ||
    text.includes("cloud")
  ) {
    return "☁️";
  }

  if (
    text.includes("clear") ||
    text.includes("sunny") ||
    text.includes("sun")
  ) {
    return "☀️";
  }

  return "🌤️";
}

const cityTimeZones = {
  kathmandu: "Asia/Kathmandu",
  "new-york": "America/New_York",
  london: "Europe/London",
  tokyo: "Asia/Tokyo",
  sydney: "Australia/Sydney",
  cairo: "Africa/Cairo",
  "sao-paulo": "America/Sao_Paulo",
};

export default function WeatherCard({
  cityName,
  cityId,
  weather,
  loading,
  error,
}) {
  const { unit, toggleUnit } = usePreferences();

  const [currentTime, setCurrentTime] =
    useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  if (loading) {
    return (
      <div className="weather-card">
        <p>🌤️ Loading weather for {cityName}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card">
        <p>😕 Couldn't load weather</p>

        <p className="weather-card__error-detail">
          {error}
        </p>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  const displayTemp = toDisplayTemp(
    weather.temperatureC,
    unit
  );

  const weatherEmoji = getWeatherEmoji(
    weather.conditions
  );

  const timeZone = cityTimeZones[cityId];

  const formattedTime = currentTime.toLocaleTimeString(
    "en-US",
    {
      timeZone: timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );

  return (
    <div className="weather-card">

      <div className="weather-card__header">
        <h2>
          📍 {cityName}
        </h2>

        <button
          className="unit-toggle"
          onClick={toggleUnit}
          type="button"
        >
          <span
            className={
              unit === "C"
                ? "unit-active"
                : ""
            }
          >
            °C
          </span>

          <span className="unit-divider">
            |
          </span>

          <span
            className={
              unit === "F"
                ? "unit-active"
                : ""
            }
          >
            °F
          </span>
        </button>
      </div>

      <p className="weather-card__temp">
        {displayTemp.toFixed(1)}°{unit}
      </p>

      <p className="weather-card__conditions">
        <span className="weather-card__emoji">
          {weatherEmoji}
        </span>

        {weather.conditions}
      </p>

      <dl className="weather-card__metrics">

        <div>
          <dt>Humidity</dt>

          <dd>
            💧 {weather.humidity}%
          </dd>
        </div>

        <div>
          <dt>Wind</dt>

          <dd>
            💨 {weather.windSpeed} km/h
          </dd>
        </div>

        <div>
          <dt>Current Time</dt>

          <dd>
            🕐 {formattedTime}
          </dd>
        </div>

      </dl>

    </div>
  );
}