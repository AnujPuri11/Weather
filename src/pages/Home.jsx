import { useEffect, useState } from "react";
import CitySelector from "../components/CitySelector";
import WeatherCard from "../components/WeatherCard";
import cities, { DEFAULT_CITY_ID } from "../data/cities";
import { fetchCurrentWeather } from "../services/weatherApi";

export default function Home() {
  const [selectedCityId, setSelectedCityId] = useState(DEFAULT_CITY_ID);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const selectedCity = cities.find((c) => c.id === selectedCityId);

  // Fetch weather whenever the selected city changes. This also covers the
  // "on initial mount, fetch the default city" requirement because
  // selectedCityId starts populated with DEFAULT_CITY_ID.
  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError(null);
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

    // Cancel any in-flight request if the user switches cities again
    // before the previous request resolves, or the component unmounts.
    return () => controller.abort();
  }, [selectedCityId, selectedCity.lat, selectedCity.lon]);

  return (
    <section className="page home-page">
      <h1>Current Weather</h1>
      <p className="page__intro">
        Select a city to see live temperature, humidity, and conditions.
      </p>

      <CitySelector selectedCityId={selectedCityId} onChange={setSelectedCityId} />

      <WeatherCard
        cityName={selectedCity.name}
        weather={weather}
        loading={loading}
        error={error}
      />
    </section>
  );
}
