import React from 'react';

/** Labelled text input. Pass `label` for a stacked mono label, `invalid` for the error state. */
export function Input({ label, invalid = false, hint, id, className = '', ...rest }) {
  const inputId = id || (label ? `exp-in-${Math.random().toString(36).slice(2, 8)}` : undefined);
  const input = (
    <input
      id={inputId}
      className={['exp-input', invalid ? 'exp-input--invalid' : '', className].filter(Boolean).join(' ')}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
  if (!label && !hint) return input;
  return (
    <div className="exp-field">
      {label && <label className="exp-field__label" htmlFor={inputId}>{label}</label>}
      {input}
      {hint && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-caption)', color: invalid ? 'var(--red-500)' : 'var(--text-faint)' }}>{hint}</span>}
    </div>
  );
}
