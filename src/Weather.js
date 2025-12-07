import React, { useState } from "react";
import axios from "axios";
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from "react-icons/wi";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = process.env.REACT_APP_WEATHER_KEY;

  const getWeather = async () => {
    if (!city) return;
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
    } catch (err) {
      alert("City not found!");
    }
  };

  // --- Get color class based on weather ---
  const getWeatherClass = () => {
    if (!weather) return "";
    const main = weather.weather[0].main;
    if (main === "Clear") return "weather-sunny";
    if (main === "Clouds") return "weather-cloudy";
    if (main === "Rain" || main === "Drizzle") return "weather-rainy";
    if (main === "Thunderstorm") return "weather-thunder";
    if (main === "Snow") return "weather-snow";
    if (["Smoke", "Mist", "Haze"].includes(main)) return "weather-smoke";
    return "text-white";
  };

  // --- Get temperature color class ---
  const getTempClass = () => {
    if (!weather) return "";
    const temp = weather.main.temp;
    if (temp > 30) return "temp-hot";
    if (temp < 15) return "temp-cold";
    return "temp-mild";
  };

  // --- Render proper icon based on weather ---
  const renderIcon = () => {
    if (!weather) return null;
    const main = weather.weather[0].main;
    switch (main) {
      case "Clear":
        return <WiDaySunny />;
      case "Clouds":
        return <WiCloud />;
      case "Rain":
      case "Drizzle":
        return <WiRain />;
      case "Thunderstorm":
        return <WiThunderstorm />;
      case "Snow":
        return <WiSnow />;
      case "Smoke":
      case "Mist":
      case "Haze":
        return <WiCloud />;
      default:
        return <WiDaySunny />;
    }
  };

  // --- Background gradient based on weather ---
  const getBackgroundClass = () => {
    if (!weather) return "from-blue-400 via-purple-400 to-pink-400";
    const main = weather.weather[0].main;
    switch (main) {
      case "Clear":
        return "from-yellow-400 via-orange-300 to-yellow-500";
      case "Clouds":
        return "from-blue-300 via-gray-400 to-gray-500";
      case "Rain":
      case "Drizzle":
        return "from-blue-600 via-blue-500 to-indigo-700";
      case "Thunderstorm":
        return "from-purple-700 via-indigo-700 to-black";
      case "Snow":
        return "from-white via-gray-200 to-blue-200";
      case "Smoke":
      case "Mist":
      case "Haze":
        return "from-gray-400 via-gray-500 to-gray-600";
      default:
        return "from-pink-400 via-purple-400 to-blue-400";
    }
  };

  return (
    <div
      className={`relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-r ${getBackgroundClass()} bg-animate-gradientBG p-5`}
    >
      <h1 className="weather-title">Weather App</h1>
      <p className="weather-subtitle">
        Get real-time weather updates for any city 🌍
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-10 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter city..."
          className="weather-input"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="weather-button" onClick={getWeather}>
          Search
        </button>
      </div>

      {weather && (
        <div className="weather-card">
          <h2 className="text-3xl font-bold mb-2">{weather.name}</h2>

          <div
            className={`weather-icon ${getWeatherClass()} animate-bounce-slow text-9xl`}
          >
            {renderIcon()}
          </div>

          <p
            className={`text-4xl font-bold ${getTempClass()} ${getWeatherClass()}`}
          >
            {weather.main.temp}°C
          </p>
          <p className="capitalize text-lg">{weather.weather[0].description}</p>
        </div>
      )}

      {/* Smoke animation for hazy weather */}
      {weather &&
        ["Smoke", "Mist", "Haze"].includes(weather.weather[0].main) && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`w-6 h-2 bg-gray-200/50 rounded-full absolute animate-smoke smoke-left-${
                  (i % 5) + 1
                }`}
              />
            ))}
          </div>
        )}
    </div>
  );
};

export default Weather;
