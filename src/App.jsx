import { useState } from "react";
import WeatherCard from "./WeatherCard.jsx";
import WeatherDetailsCard from "./WeatherDetailsCard.jsx";

const API_KEY = "eb3509fa75bbecc2fa3c21e162c48530";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const searchWeather = async () => {
    if (!city) {
      alert("Enter a city");
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === "404") {
      alert("City not found");
      return;
    }

    setWeather(data);
  };

  return (
    <div className="container-box">
      <h2 className="text-center mb-3">🌤 Weather App</h2>

      <input
        className="form-control"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button className="btn btn-primary w-100 mt-3" onClick={searchWeather}>
        Search
      </button>

      {weather && (
        <>
          <WeatherCard data={weather} />
          <WeatherDetailsCard data={weather} />
        </>
      )}
    </div>
  );
}

export default App;
