import React, { useEffect } from 'react';
import CityCard from './CityCard';
import SearchBar from '../SearchBar/SearchBar';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWeatherForCity, selectAllWeather } from '../../redux/slices/weatherSlice';
import { selectFavorites } from '../../redux/slices/favoritesSlice';
import Settings from '../Settings/Settings';
import './Dashboard.css';

export default function Dashboard() {
  const dispatch = useDispatch();
  const weatherList = useSelector(selectAllWeather);
  const favorites = useSelector(selectFavorites);

  useEffect(() => {
    // Fetch weather for favorites or default city
    if (favorites.length) {
      favorites.forEach((city) => dispatch(fetchWeatherForCity(city)));
    } else {
      dispatch(fetchWeatherForCity(import.meta.env.VITE_DEFAULT_CITY || 'Delhi'));
    }

    // Auto refresh every 60s
    const interval = setInterval(() => {
      (favorites.length ? favorites : [import.meta.env.VITE_DEFAULT_CITY || 'Delhi']).forEach((c) =>
        dispatch(fetchWeatherForCity(c))
      );
    }, 60000);

    return () => clearInterval(interval);
  }, [dispatch, favorites]);

  return (
    <div className="app-shell">
      <div className="header card">
        <div className="brand">
          <img
            src="/icons/sunny.svg"
            alt="logo"
            style={{ width: 40, marginRight: 8 }}
            onError={(e) => (e.target.style.display = 'none')}
          />
          <div>
            <h1>Weather Analytics</h1>
            <div className="muted">Realtime • Forecasts • Trends</div>
          </div>
        </div>

        <div className="controls">
          <SearchBar />
          <Settings />
        </div>
      </div>

      <div className="grid">
        {weatherList?.length ? (
          weatherList.map((w) => <CityCard key={w.city} data={w} />)
        ) : (
          <div className="card muted">Loading weather data...</div>
        )}
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <h3>Favorites</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {favorites.length ? (
            favorites.map((f) => (
              <small className="muted" key={f}>
                {f}
              </small>
            ))
          ) : (
            <div className="muted">No favorites yet — search and add.</div>
          )}
        </div>
      </div>

      <div className="footer muted">Powered by OpenWeatherMap • Data refresh every 60s</div>
    </div>
  );
}
