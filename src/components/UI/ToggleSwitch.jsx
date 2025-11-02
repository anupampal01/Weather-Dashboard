import React from 'react';
export default function ToggleSwitch({on, onChange}) {
  return (
    <label style={{display:'inline-flex',alignItems:'center',gap:8}}>
      <input type="checkbox" checked={on} onChange={e=>onChange(e.target.checked)} />
      <span className="muted">{on ? 'On' : 'Off'}</span>
    </label>
  );
}
