import React, { useState } from "react";

const BottomNav = () => {
  const [active, setActive] = useState("Home");

  const navigation = [
    {
      name: "Home",
      icon: "⌂",
    },
    {
      name: "Forecast",
      icon: "◫",
    },
    {
      name: "Locations",
      icon: "⌖",
    },
    {
      name: "Settings",
      icon: "⚙",
    },
  ];

  return (
    <nav className="bottom-nav">
      {navigation.map((item) => (
        <button
          key={item.name}
          className={
            active === item.name ? "active" : ""
          }
          onClick={() => setActive(item.name)}
        >
          <span>{item.icon}</span>
          <small>{item.name}</small>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;