import React from "react";

import humidityIcon from "../assets/humidity.png";
import windIcon from "../assets/wind.png";
import temperatureIcon from "../assets/temperature.png";
const WeatherStats = ({ weather }) => {
  const stats = [
    {
      title: "Humidity",
      value: `${weather.humidity}%`,
      description: "Normal",
      icon: humidityIcon,
    },
    {
      title: "Wind Speed",
      value: `${weather.wind} km/h`,
      description: "Moderate",
      icon: windIcon,
    },
    {
      title: "Feels Like",
      value: `${weather.feelsLike}°`,
      description: "Similar",
      icon: temperatureIcon,
    },
    {
      title: "Pressure",
      value: `${weather.pressure}`,
      description: "hPa",
      icon: "◉",
    },
  ];

  return (
    <section className="stats-grid">
      {stats.map((stat, index) => (
        <div className="stat-card" key={index}>
          <div className="stat-icon">
            {typeof stat.icon === "string" && stat.icon.length <= 2 ? (
              stat.icon
            ) : (
              <img src={stat.icon} alt={stat.title} />
            )}
          </div>

          <div className="stat-content">
            <span>{stat.title}</span>

            <strong>{stat.value}</strong>

            <small>{stat.description}</small>
          </div>
        </div>
      ))}
    </section>
  );
};

export default WeatherStats;
