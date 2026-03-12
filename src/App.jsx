import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "e4b5837a1cf44646a2362058262901";

  const fetchWeather = async () => {
    if (!city) return;

    const res = await fetch(
      // `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=5&aqi=yes`
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=5&aqi=yes`
    );

    const data = await res.json();
    setWeather(data);
  };
  const getBackground = (condition) => {
  if(condition.includes("Rain")) return "rain";
  if(condition.includes("Sunny")) return "sunny";
  return "cloudy";
};



  return (
    <div className="app">
      <div className="dashboard">
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
        
      
        <div className="main-card">
          <div className="search">
            <input
              type="text"
              placeholder="Search city..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            />
          </div>

          {weather && (
            <>
              <p className="date">{weather.location.localtime}</p>

              <h2 className="city">
                {weather.location.name}, {weather.location.country}
              </h2>

              <img
                src={weather.current.condition.icon}
                alt=""
                className="icon"
              />

              <h1 className="big-temp">
                {weather.current.temp_c}°
              </h1>

              <p className="condition">
                {weather.current.condition.text}
              </p>

              <div className="details">
                <div>Wind: {weather.current.wind_kph} kph</div>
                <div>Humidity: {weather.current.humidity}%</div>
                <div>Pressure: {weather.current.pressure_mb}</div>
              </div>
            </>
          )}
        </div>

      
        <div className="forecast-section">
          {weather &&
            weather.forecast.forecastday.map((day, index) => (
              <div key={index} className="forecast-day">
                <h3>{day.date}</h3>
                <img src={day.day.condition.icon} alt="" />
                <p>{day.day.avgtemp_c}°C</p>
                <small>{day.day.condition.text}</small>
              </div>
            ))}
        </div>

      </div>
    </div>
  );
}

