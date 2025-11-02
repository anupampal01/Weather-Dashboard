import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherForCity } from '../redux/slices/weatherSlice';

export default function useFetchWeather(city) {
  const dispatch = useDispatch();
  const data = useSelector((s) =>
    s.weather.list.find((x) => x.city.toLowerCase() === city.toLowerCase())
  );

  useEffect(() => {
    if (!city) return;
    dispatch(fetchWeatherForCity(city));

    const interval = setInterval(() => {
      dispatch(fetchWeatherForCity(city));
    }, 60000); // refresh every 60s

    return () => clearInterval(interval);
  }, [city, dispatch]);

  return data;
}
