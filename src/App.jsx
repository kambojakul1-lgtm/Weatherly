import React, { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherHero from "./components/WeatherHero";
import WeatherStats from "./components/WeatherStats";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import BottomNav from "./components/BottomNav";

import { getWeather } from "./services/weatherApi";

const App = () => {
  const [city, setCity] = useState("New Delhi");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWeather = async (searchCity) => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeather(searchCity);

      setWeather(data);
    } catch (error) {
      setError("Unable to find weather for this city.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = () => {
    fetchWeather(city);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">
          <div className="loader"></div>
          <p>Getting weather...</p>
        </div>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="app">
        <div className="error-screen">
          <h2>🌧️ Something went wrong</h2>
          <p>{error}</p>

          <button onClick={() => fetchWeather(city)}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const weatherData = {
    city: weather.location.name,
    country: weather.location.country,
    temperature: Math.round(weather.current.temp_c),
    condition: weather.current.condition.text,
    high: Math.round(weather.forecast.forecastday[0].day.maxtemp_c),
    low: Math.round(weather.forecast.forecastday[0].day.mintemp_c),
    humidity: weather.current.humidity,
    wind: Math.round(weather.current.wind_kph),
    feelsLike: Math.round(weather.current.feelslike_c),
    pressure: Math.round(weather.current.pressure_mb),
  };

  return (
    <div className="app">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <div className="weather-container">
        <Navbar />

        <main>
          <SearchBar
            city={city}
            setCity={setCity}
            onSearch={handleSearch}
          />

          <WeatherHero weather={weatherData} />

          <WeatherStats weather={weatherData} />

          <HourlyForecast />

          <DailyForecast />
        </main>

        <BottomNav />
      </div>
    </div>
  );
};

export default App;