"use client"

import { useState, useEffect } from "react";

export default function Weather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=43.7&longitude=-79.4&current_weather=true")
      .then((res) => res.json())
      .then((data) => setWeather(data.current_weather))
      .catch((err) => console.error("Error fetching weather:", err));
  }, []);

  return (
    <div>
      <h2>Toronto Weather</h2>
      {weather ? (
        <p>Temperature: {weather.temperature}°C | Wind: {weather.windspeed} km/h</p>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  );
}