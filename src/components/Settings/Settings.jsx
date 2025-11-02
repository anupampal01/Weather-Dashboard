import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleUnit, selectUnit } from '../../redux/slices/settingsSlice';

export default function Settings(){
  const dispatch = useDispatch();
  const unit = useSelector(selectUnit);

  return (
    <div className="card">
      <h3>Settings</h3>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        <div className="muted">Units</div>
        <button className="card" onClick={()=>dispatch(toggleUnit())} style={{padding:'6px 10px'}}>
          {unit === 'metric' ? 'Celsius' : 'Fahrenheit'}
        </button>
      </div>
    </div>
  );
}
