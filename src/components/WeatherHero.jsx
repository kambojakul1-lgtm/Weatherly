import React from "react";
import clearIcon from "../assets/clear.png";

const WeatherHero = ({ weather }) => {
  return (
    <section className="weather-hero">
      <div className="hero-location">
        <div>
          <span className="location-label">
            Current Location
          </span>

          <h2>{weather.city}</h2>

          <p>{weather.country}</p>
        </div>

        <div className="date">
          <span>Saturday</span>
          <strong>15 August</strong>
        </div>
      </div>

      <div className="hero-weather">
        <div className="weather-visual">
          <div className="sun-glow"></div>

          <img
            src={clearIcon}
            alt="Clear weather"
          />
        </div>

        <div className="temperature">
          <div>
            <span>{weather.temperature}</span>
            <sup>°C</sup>
          </div>

          <h3>{weather.condition}</h3>

          <p>
            Feels like {weather.feelsLike}°C
          </p>
        </div>

        <div className="temperature-range">
          <div>
            <span>H</span>
            <strong>{weather.high}°</strong>
          </div>

          <div>
            <span>L</span>
            <strong>{weather.low}°</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeatherHero;