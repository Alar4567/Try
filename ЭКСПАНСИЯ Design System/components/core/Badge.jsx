import React from 'react';

/** Compact status / category label in mono type. */
export function Badge({ variant = 'outline', dot = false, className = '', children, ...rest }) {
  const cls = ['exp-badge', variant !== 'outline' ? `exp-badge--${variant}` : '', className]
    .filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      {dot && <span className="exp-badge__dot" />}
      {children}
    </span>
  );
}
