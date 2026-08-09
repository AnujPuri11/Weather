import { useEffect, useState } from "react";
import CitySelector from "../components/CitySelector";
import WeatherCard from "../components/WeatherCard";
import HourlyForecast from "../components/HourlyForecast";
import cities, { DEFAULT_CITY_ID } from "../data/cities";
import { fetchCurrentWeather } from "../services/weatherApi";

export default function Home() {
  const [selectedCityId, setSelectedCityId] =
    useState(DEFAULT_CITY_ID);

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const selectedCity = cities.find(
    (city) => city.id === selectedCityId
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError(null);
      setWeather(null);

      try {
        const data = await fetchCurrentWeather(
          selectedCity.lat,
          selectedCity.lon,
          controller.signal
        );

        setWeather(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unknown error");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, [selectedCityId]);

  return (
    <section>
      <h1>Current Weather</h1>

      <p>
        Select a city to see live temperature,
        humidity, and conditions.
      </p>

      <CitySelector
        selectedCityId={selectedCityId}
        onChange={setSelectedCityId}
      />

      <WeatherCard
        key={selectedCityId}
        cityName={selectedCity.name}
        cityId={selectedCity.id}
        weather={weather}
        loading={loading}
        error={error}
      />

      {!loading && weather?.hourly && (
        <HourlyForecast
          hourly={weather.hourly}
        />
      )}
    </section>
  );
}