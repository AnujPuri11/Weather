import cities from "../data/cities";

export default function CitySelector({ selectedCityId, onChange }) {
  return (
    <div className="city-selector">
      <label htmlFor="city-select">Choose a city</label>
      <select
        id="city-select"
        value={selectedCityId}
        onChange={(e) => onChange(e.target.value)}
      >
        {cities.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}


