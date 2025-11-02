import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function RainChart({ data = [], type = 'hourly' }) {
  if (!data?.length) return <div className="muted">No rain data</div>;

  const mapped = data.map((d) => {
    const dt = new Date(d.dt * 1000);
    const name = type === 'hourly' ? `${dt.getHours()}:00` : dt.toLocaleDateString();
    const rain = d.rain?.['3h'] ?? d.rain ?? 0;
    return { name, rain };
  });

  return (
    <div style={{ width: '100%', height: 220 }}>
      <ResponsiveContainer>
        <BarChart data={mapped}>
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis label={{ value: 'mm', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Bar dataKey="rain" fill="#4fa3ff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
