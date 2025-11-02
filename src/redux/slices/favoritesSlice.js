import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: JSON.parse(localStorage.getItem('favs') || '[]')
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action){ if(!state.list.includes(action.payload)) state.list.push(action.payload); localStorage.setItem('favs', JSON.stringify(state.list)); },
    removeFavorite(state, action){ state.list = state.list.filter(x=>x!==action.payload); localStorage.setItem('favs', JSON.stringify(state.list)); },
    toggleFavorite(state, action){
      const v = action.payload;
      if(state.list.includes(v)) state.list = state.list.filter(x=>x!==v); else state.list.push(v);
      localStorage.setItem('favs', JSON.stringify(state.list));
    }
  }
});

export const { addFavorite, removeFavorite, toggleFavorite } = favoritesSlice.actions;
export const selectFavorites = state => state.favorites.list;
export default favoritesSlice.reducer;
