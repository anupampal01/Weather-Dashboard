import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchWeatherForCity } from '../../redux/slices/weatherSlice';
import { addFavorite } from '../../redux/slices/favoritesSlice';
import './SearchBar.css';

export default function SearchBar(){
  const [q, setQ] = useState('');
  const dispatch = useDispatch();

  const search = (e) => {
    e.preventDefault();
    if(!q) return;
    dispatch(fetchWeatherForCity(q));
    setQ('');
  };

  return (
    <form onSubmit={search} style={{display:'flex',gap:8}}>
      <input className="search-input" placeholder="Search city (e.g., Mumbai)" value={q} onChange={e=>setQ(e.target.value)} />
      <button className="card" type="submit" style={{padding:'8px 12px'}}>Search</button>
    </form>
  );
}
