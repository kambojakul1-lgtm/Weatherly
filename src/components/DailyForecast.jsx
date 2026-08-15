import React from "react";

import clearIcon from "../assets/clear.png";
import cloudIcon from "../assets/cloud.png";
import rainIcon from "../assets/rain.png";
import drizzleIcon from "../assets/drizzle.png";

const dailyData = [
  {
    day: "Sunday",
    date: "16 Aug",
    condition: "Clear",
    high: 35,
    low: 27,
    icon: clearIcon,
  },
  {
    day: "Monday",
    date: "17 Aug",
    condition: "Cloudy",
    high: 33,
    low: 26,
    icon: cloudIcon,
  },
  {
    day: "Tuesday",
    date: "18 Aug",
    condition: "Rain",
    high: 31,
    low: 25,
    icon: rainIcon,
  },
  {
    day: "Wednesday",
    date: "19 Aug",
    condition: "Drizzle",
    high: 30,
    low: 24,
    icon: drizzleIcon,
  },
];

const DailyForecast = () => {
  return (
    <section className="forecast-section daily-section">
      <div className="section-heading">
        <div>
          <span>EXTENDED</span>
          <h2>7-Day Forecast</h2>
        </div>
      </div>

      <div className="daily-list">
        {dailyData.map((item) => (
          <div className="daily-card" key={item.day}>
            <div className="day-info">
              <strong>{item.day}</strong>
              <span>{item.date}</span>
            </div>

            <div className="daily-condition">
              <img src={item.icon} alt={item.condition} />
              <span>{item.condition}</span>
            </div>

            <div className="daily-temperature">
              <strong>{item.high}°</strong>
              <span>{item.low}°</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DailyForecast;