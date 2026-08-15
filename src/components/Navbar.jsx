import React from "react";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="brand">
        <div className="brand-icon">
          ☁
        </div>

        <div>
          <h1>Weatherly</h1>
          <span>Weather Dashboard</span>
        </div>
      </div>

      <div className="navbar-actions">
        <button className="unit-button active">
          °C
        </button>

        <button className="unit-button">
          °F
        </button>

        <button className="settings-button">
          ⚙
        </button>
      </div>
    </header>
  );
};

export default Navbar;