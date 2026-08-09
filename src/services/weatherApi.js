const BASE_URL = "https://api.open-meteo.com/v1/forecast";

const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow fall",
  73: "Moderate snow fall",
  75: "Heavy snow fall",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail",
};

export function describeWeatherCode(code) {
  return WEATHER_CODES[code] ?? "Unknown conditions";
}

export async function fetchCurrentWeather(
  lat,
  lon,
  signal
) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,

    current:
      "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",

    hourly:
      "temperature_2m,weather_code,precipitation_probability",

    timezone: "auto",

    forecast_days: "2",
  });

  const response = await fetch(
    `${BASE_URL}?${params.toString()}`,
    {
      signal,
    }
  );

  if (!response.ok) {
    throw new Error(
      `Weather request failed with status ${response.status}`
    );
  }

  const data = await response.json();

  const current = data.current;

  return {
    temperatureC: current.temperature_2m,

    humidity: current.relative_humidity_2m,

    windSpeed: current.wind_speed_10m,

    conditions: describeWeatherCode(
      current.weather_code
    ),

    weatherCode: current.weather_code,

    observedAt: current.time,

    timezone: data.timezone,

    timezoneAbbreviation:
      data.timezone_abbreviation,

    hourly: {
      time: data.hourly.time,

      temperature:
        data.hourly.temperature_2m,

      weatherCode:
        data.hourly.weather_code,

      precipitationProbability:
        data.hourly.precipitation_probability,
    },
  };
}




