import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite, selectFavorites } from '../../redux/slices/favoritesSlice';
import { useNavigate } from 'react-router-dom';
import './CityCard.css';

export default function CityCard({ data }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favorites = useSelector(selectFavorites);

  if (!data || !data.current) return null;

  const { city, current } = data;
  const icon = current.weather?.[0]?.icon || '01d';
  const temp = Math.round(current.main?.temp || current.temp);
  const desc = current.weather?.[0]?.description || '';
  const isFav = favorites.includes(city);

  return (
    <div className="card city-card" onClick={() => navigate(`/city/${encodeURIComponent(city)}`)}>
      <div className="city-header">
        <h2>{city}</h2>
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={desc}
          className="weather-icon"
          onError={(e) => (e.target.style.display = 'none')}
        />
      </div>

      <div className="city-body">
        <div className="temp">{temp}°C</div>
        <div className="desc">{desc}</div>
        <div className="muted">
          Humidity: {current.main?.humidity ?? current.humidity}% | Wind:{' '}
          {current.wind?.speed ?? current.wind_speed} m/s
        </div>
      </div>

      <button
        className="fav-btn"
        onClick={(e) => {
          e.stopPropagation();
          dispatch(toggleFavorite(city));
        }}
        title={isFav ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFav ? '💖' : '🤍'}
      </button>
    </div>
  );
}
