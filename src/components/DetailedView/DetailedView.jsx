import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherForCity, selectWeatherByCity } from '../../redux/slices/weatherSlice';
import TemperatureChart from '../Charts/TemperatureChart';
import './DetailedView.css';

export default function DetailedView() {
  const { city } = useParams();
  const dispatch = useDispatch();
  const data = useSelector((state) => selectWeatherByCity(state, decodeURIComponent(city)));

  useEffect(() => {
    dispatch(fetchWeatherForCity(decodeURIComponent(city)));
  }, [city, dispatch]);

  if (!data)
    return (
      <div className="app-shell">
        <div className="card">Loading...</div>
      </div>
    );

  const { current, hourly = [], daily = [], unit } = data;

  return (
    <div className="app-shell">
      <div className="card">
        <h2>{data.city}</h2>
        <div className="muted">
          Current: {Math.round(current.main?.temp || current.temp)}°{unit === 'metric' ? 'C' : 'F'} •{' '}
          {current.weather?.[0]?.description}
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Hourly (next 24h)</h3>
          <TemperatureChart data={hourly.slice(0, 8)} unit={unit} type="hourly" />
        </div>

        <div className="card">
          <h3>Daily (5-day)</h3>
          <TemperatureChart data={daily.slice(0, 5)} unit={unit} type="daily" />
        </div>

        <div className="card">
          <h3>Details</h3>
          <div className="muted">Pressure: {current.main?.pressure} hPa</div>
          <div className="muted">Humidity: {current.main?.humidity}%</div>
          <div className="muted">Wind Speed: {current.wind?.speed} m/s</div>
        </div>
      </div>
    </div>
  );
}
