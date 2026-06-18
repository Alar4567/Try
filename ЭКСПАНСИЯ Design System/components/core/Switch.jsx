import React from 'react';

/** Toggle switch. Controlled via `checked`/`onChange` or uncontrolled. */
export function Switch({ label, className = '', id, ...rest }) {
  const sid = id || `exp-sw-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <label className={`exp-switch ${className}`} htmlFor={sid}>
      <input type="checkbox" id={sid} {...rest} />
      <span className="exp-switch__track"><span className="exp-switch__thumb" /></span>
      {label && <span className="exp-switch__label">{label}</span>}
    </label>
  );
}
