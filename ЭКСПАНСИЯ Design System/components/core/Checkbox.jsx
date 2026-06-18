import React from 'react';

/** Checkbox with accent fill + check glyph. */
export function Checkbox({ label, className = '', id, ...rest }) {
  const cid = id || `exp-cb-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <label className={`exp-check ${className}`} htmlFor={cid}>
      <input type="checkbox" id={cid} {...rest} />
      <span className="exp-check__box">
        <svg viewBox="0 0 20 20" fill="none"><path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeLinecap="square" strokeLinejoin="miter" /></svg>
      </span>
      {label && <span className="exp-check__label">{label}</span>}
    </label>
  );
}
