import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import CityDetails from '../pages/CityDetails';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';
import Settings from '../components/Settings/Settings';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/city/:city" element={<CityDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
