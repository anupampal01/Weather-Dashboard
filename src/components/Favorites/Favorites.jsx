import React from 'react';
import { useSelector } from 'react-redux';
import { selectFavorites } from '../../redux/slices/favoritesSlice';

export default function Favorites() {
  const favs = useSelector(selectFavorites);
  return (
    <div className="card">
      <h3>Favorites</h3>
      {favs.length ? (
        favs.map((f) => (
          <div key={f} className="muted">
            {f}
          </div>
        ))
      ) : (
        <div className="muted">No favorites</div>
      )}
    </div>
  );
}
