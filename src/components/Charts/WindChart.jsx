import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function WindChart({ data = [], type = 'hourly' }) {
  if (!data?.length) return <div className="muted">No wind data</div>;

  const mapped = data.map((d) => {
    const dt = new Date(d.dt * 1000);
    const name = type === 'hourly' ? `${dt.getHours()}:00` : dt.toLocaleDateString();
    const wind = d.wind?.speed ?? d.wind_speed;
    return { name, wind };
  });

  return (
    <div style={{ width: '100%', height: 220 }}>
      <ResponsiveContainer>
        <LineChart data={mapped}>
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis label={{ value: 'm/s', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Line type="monotone" dataKey="wind" stroke="#82ca9d" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
