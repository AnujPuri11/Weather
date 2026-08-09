function getWeatherEmoji(code) {
  if (code === 0) return "☀️";
  if (code === 1) return "🌤️";
  if (code === 2) return "⛅";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code === 51 || code === 53 || code === 55) return "🌦️";
  if (code === 61 || code === 63 || code === 65) return "🌧️";
  if (code === 71 || code === 73 || code === 75) return "❄️";
  if (code === 80 || code === 81 || code === 82) return "🌦️";
  if (code === 95 || code === 96 || code === 99) return "⛈️";

  return "🌡️";
}

export default function HourlyForecast({ hourly }) {
  if (!hourly || !hourly.time) {
    return null;
  }

  const currentHour = new Date().getHours();

  const startIndex = hourly.time.findIndex((time) => {
    const forecastHour = new Date(time).getHours();

    return forecastHour > currentHour;
  });

  // If no matching hour is found, start from the beginning
  const firstIndex = startIndex === -1 ? 0 : startIndex;

  // Show next 12 hours
  const forecastTimes = hourly.time.slice(
    firstIndex,
    firstIndex + 12
  );

  return (
    <section className="hourly-forecast">
      <h2>🕐 Hourly Forecast</h2>

      <div className="hourly-list">
        {forecastTimes.map((time, index) => {
          const actualIndex = firstIndex + index;
          const weatherCode = hourly.weatherCode[actualIndex];

          return (
            <div className="hourly-card" key={time}>

              <p className="hourly-time">
                {new Date(time).toLocaleTimeString([], {
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>

              <div className="weather-emoji">
                {getWeatherEmoji(weatherCode)}
              </div>

              <p className="hourly-temp">
                🌡️{" "}
                {Math.round(
                  hourly.temperature[actualIndex]
                )}
                °C
              </p>

              <p className="hourly-condition">
                {hourly.weatherCode[actualIndex]}
              </p>

              <p className="hourly-rain">
                💧 Rain:{" "}
                {hourly.precipitationProbability[actualIndex] ?? 0}%
              </p>

            </div>
          );
        })}
      </div>
    </section>
  );
}