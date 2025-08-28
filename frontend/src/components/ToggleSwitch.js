import React from 'react';
import './ToggleSwitch.css';

const ToggleSwitch = ({ checked, onChange, id = 'toggleSwitch' }) => (
  <div className="toggle-switch">
    <input
      type="checkbox"
      id={id}
      className="toggle-switch-checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
    />
    <label className="toggle-switch-label" htmlFor={id}>
      <span className="toggle-switch-inner" />
      <span className="toggle-switch-switch" />
    </label>
  </div>
);

export default ToggleSwitch;
