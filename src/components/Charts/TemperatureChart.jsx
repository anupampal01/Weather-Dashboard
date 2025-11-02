import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function TemperatureChart({ data = [], unit = 'metric', type = 'hourly' }) {
  if (!data || !data.length) return <div className="muted">No temperature data</div>;

  const mapped = data.map((d) => {
    const dt = new Date(d.dt * 1000);
    const name = type === 'hourly' ? `${dt.getHours()}:00` : dt.toLocaleDateString();
    const temp = Math.round(d.temp?.day ?? d.temp);
    return { name, temp };
  });

  return (
    <div style={{ width: '100%', height: 220 }}>
      <ResponsiveContainer>
        <LineChart data={mapped}>
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis label={{ value: unit === 'metric' ? '°C' : '°F', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Line type="monotone" dataKey="temp" stroke="#4fa3ff" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
