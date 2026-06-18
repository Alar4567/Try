import React from 'react';

/** Signature mono eyebrow label with an accent tick. */
export function MonoLabel({ tick = true, className = '', children, ...rest }) {
  return (
    <span className={`exp-label ${className}`} {...rest}>
      {tick && <span className="exp-label__tick">▍</span>}
      {children}
    </span>
  );
}
