import React from "react";

import clearIcon from "../assets/clear.png";
import cloudIcon from "../assets/cloud.png";
import rainIcon from "../assets/rain.png";

const hourlyData = [
  {
    time: "5 PM",
    temp: 34,
    icon: clearIcon,
  },
  {
    time: "6 PM",
    temp: 33,
    icon: clearIcon,
  },
  {
    time: "7 PM",
    temp: 31,
    icon: cloudIcon,
  },
  {
    time: "8 PM",
    temp: 30,
    icon: cloudIcon,
  },
  {
    time: "9 PM",
    temp: 29,
    icon: rainIcon,
  },
  {
    time: "10 PM",
    temp: 28,
    icon: rainIcon,
  },
];

const HourlyForecast = () => {
  return (
    <section className="forecast-section">
      <div className="section-heading">
        <div>
          <span>FORECAST</span>
          <h2>Hourly Forecast</h2>
        </div>

        <button>Next 24h →</button>
      </div>

      <div className="hourly-list">
        {hourlyData.map((item, index) => (
          <div
            className={`hour-card ${
              index === 0 ? "selected" : ""
            }`}
            key={item.time}
          >
            <span>{item.time}</span>

            <img src={item.icon} alt="weather" />

            <strong>{item.temp}°</strong>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HourlyForecast;