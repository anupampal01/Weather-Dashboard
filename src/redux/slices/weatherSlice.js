import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import weatherAPI from '../../services/weatherAPI';
import cacheService from '../../services/cacheService';

// 🔹 Async thunk to fetch weather by city name
export const fetchWeatherForCity = createAsyncThunk(
  'weather/fetchCity',
  async (city, thunkAPI) => {
    const state = thunkAPI.getState();
    const unit = state.settings.unit || 'metric';

    // ⏳ Try cache first (TTL = 55s)
    const cached = cacheService.get(city, unit);
    if (cached) return cached;

    // 🌦️ Fetch fresh data from API
    const result = await weatherAPI.getCityWeather(city, unit);
    cacheService.set(city, unit, result, 55);
    return result;
  }
);

// 🔹 Slice
const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    list: [], // each item: {city, id, current, hourly, daily, unit}
    status: 'idle'
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherForCity.fulfilled, (state, action) => {
        const payload = action.payload;
        const idx = state.list.findIndex(
          (x) => x.city.toLowerCase() === payload.city.toLowerCase()
        );

        if (idx > -1) {
          state.list[idx] = payload; // update existing city
        } else {
          state.list.unshift(payload); // add new city
        }

        state.status = 'succeeded';
      })
      .addCase(fetchWeatherForCity.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchWeatherForCity.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

// 🔹 Export reducer
export default weatherSlice.reducer;

// 🔹 Selectors
export const selectAllWeather = (state) => state.weather.list;

export const selectWeatherByCity = (state, city) => {
  if (!city) return null;
  const normalized = decodeURIComponent(city).toLowerCase();
  return state.weather.list.find(
    (w) => w.city.toLowerCase() === normalized
  );
};
