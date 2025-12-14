import React, { useState } from "react";
import "./weather.css";

export default function Weather() {
  const apiKey = "4335810f8effd483046d7ec094888d80";
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (city === "") {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found!");
        setWeather(null);
        return;
      }

      setWeather(data);
      setError("");
    } catch (err) {
      setError("Error fetching data.");
      setWeather(null);
    }
  };

  return (
    <div className="container">
      <h2>Weather App</h2>

      <div className="search-box">
        <input
          type="text"
          id="city"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button id="searchBtn" onClick={getWeather}>
          Search
        </button>
      </div>

      <div className="weather-info">
        {error && <p>{error}</p>}

        {weather && (
          <>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt=""
            />
            <div className="temp">{Math.round(weather.main.temp)}°C</div>
            <div className="desc">{weather.weather[0].description}</div>

            <div className="details">
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Wind Speed: {weather.wind.speed} km/h</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
