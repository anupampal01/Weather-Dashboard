// src/services/weatherAPI.js
const KEY = import.meta.env.VITE_OPENWEATHER_KEY?.trim();

// 🌍 Get coordinates for city name
async function getCoordinates(city) {
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${KEY}`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data || data.length === 0) throw new Error("City not found");
  return { lat: data[0].lat, lon: data[0].lon, name: data[0].name };
}

// ☀️ Fetch current weather
export async function getCurrentWeather(city, unit = "metric") {
  const { lat, lon } = await getCoordinates(city);
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${KEY}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.cod !== 200) throw new Error(data.message);
  return data;
}

// 🌤️ Fetch 5-day forecast
export async function getForecast(city, unit = "metric") {
  const { lat, lon } = await getCoordinates(city);
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${KEY}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.cod !== "200") throw new Error(data.message);
  return data;
}

// 🌡️ Unified function used by Redux thunk
// 🌡️ Unified function (Free-tier compatible)
async function getCityWeather(city, unit = "metric") {
  const { lat, lon, name } = await getCoordinates(city);

  // Current weather
  const curUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${KEY}`;
  const curRes = await fetch(curUrl);
  const current = await curRes.json();

  // Forecast (3-hour step × 5 days)
  const foreUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${KEY}`;
  const foreRes = await fetch(foreUrl);
  const forecast = await foreRes.json();

  // Transform forecast into daily/hourly buckets
  const hourly = forecast.list.slice(0, 8); // next 24h (3h step)
  const daily = forecast.list.filter((_, i) => i % 8 === 0);

  return {
    city: name,
    id: current.id,
    current,
    hourly,
    daily,
    unit
  };
}


export default {
  getCoordinates,
  getCurrentWeather,
  getForecast,
  getCityWeather, 
};
