import { createSlice } from '@reduxjs/toolkit';

const initial = {
  unit: localStorage.getItem('unit') || 'metric'
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState: initial,
  reducers: {
    toggleUnit(state){
      state.unit = state.unit === 'metric' ? 'imperial' : 'metric';
      localStorage.setItem('unit', state.unit);
    },
    setUnit(state, action){
      state.unit = action.payload;
      localStorage.setItem('unit', state.unit);
    }
  }
});

export const { toggleUnit, setUnit } = settingsSlice.actions;
export const selectUnit = state => state.settings.unit;
export default settingsSlice.reducer;
